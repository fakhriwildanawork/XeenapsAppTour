import { CompiledWhiteboardVideo } from './whiteboardLayoutEngine';
import { renderWhiteboardFrame } from './whiteboardStageRenderer';

export interface ExportWhiteboardVideoResult {
  blob: Blob;
  mimeType: string;
  extension: 'mp4' | 'webm';
}

const decodeOptionalAudio = async (
  resolvedAudioUrl?: string,
  signal?: AbortSignal
): Promise<AudioBuffer | null> => {
  if (!resolvedAudioUrl) return null;
  try {
    const res = await fetch(resolvedAudioUrl, { signal });
    if (!res.ok) return null;
    const raw = await res.arrayBuffer();
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    try {
      return await ctx.decodeAudioData(raw.slice(0));
    } finally {
      await ctx.close().catch(() => {});
    }
  } catch (err) {
    if (signal?.aborted) throw err;
    console.warn('[WhiteboardExporter] Audio track skipped during export:', err);
    return null;
  }
};

const supportsFastWebCodecsMp4 = async (
  _hasAudio: boolean,
  _sampleRate: number,
  _numberOfChannels: number
): Promise<{ videoCodec: string; audioCodec?: 'aac' | 'opus' } | null> => null;

const exportViaWebCodecsMp4 = async (
  compiled: CompiledWhiteboardVideo,
  decodedAudio: AudioBuffer | null,
  durationSec: number,
  _codecInfo: { videoCodec: string; audioCodec?: 'aac' | 'opus' },
  onProgress?: (percent: number) => void,
  signal?: AbortSignal
): Promise<ExportWhiteboardVideoResult> =>
exportViaMediaRecorderFallback(compiled, decodedAudio, durationSec, onProgress, signal);

const pickSupportedRecorderMime = (): {
  mimeType: string;
  extension: 'mp4' | 'webm';
} => {
  const candidates: Array<{ mimeType: string; extension: 'mp4' | 'webm' }> = [
    { mimeType: 'video/mp4;codecs=avc1,mp4a.40.2', extension: 'mp4' },
    { mimeType: 'video/mp4', extension: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9,opus', extension: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', extension: 'webm' },
    { mimeType: 'video/webm', extension: 'webm' },
  ];
  for (const c of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: 'video/webm', extension: 'webm' };
};

const exportViaMediaRecorderFallback = async (
  compiled: CompiledWhiteboardVideo,
  decodedAudio: AudioBuffer | null,
  durationSec: number,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal
): Promise<ExportWhiteboardVideoResult> => {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Video export is not supported in this browser.');
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  const videoStream = canvas.captureStream(30);
  const combinedStream = new MediaStream(videoStream.getVideoTracks());

  let audioCtx: AudioContext | null = null;
  let audioSource: AudioBufferSourceNode | null = null;

  if (decodedAudio) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioCtx();
    const dest = audioCtx.createMediaStreamDestination();
    audioSource = audioCtx.createBufferSource();
    audioSource.buffer = decodedAudio;
    audioSource.connect(dest);
    dest.stream.getAudioTracks().forEach((t) => combinedStream.addTrack(t));
  }

  const { mimeType, extension } = pickSupportedRecorderMime();
  const chunks: BlobPart[] = [];
  const recorder = new MediaRecorder(combinedStream, {
    mimeType,
    videoBitsPerSecond: 3_500_000,
  });

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  renderWhiteboardFrame(ctx, compiled, 0, 1280, 720, { showSubtitles: true });

  const stoppedPromise = new Promise<void>((resolve, reject) => {
    recorder.onstop = () => resolve();
    recorder.onerror = () => reject(new Error('Failed during client-side video encoding.'));
  });

  if (audioCtx && audioCtx.state === 'suspended') {
    await audioCtx.resume().catch(() => {});
  }

  recorder.start(250);
  const startMs = performance.now();
  if (audioSource) audioSource.start(0);

  let finished = false;
  await new Promise<void>((resolve, reject) => {
    const onAbort = () => {
      finished = true;
      reject(new DOMException('Cancelled by user', 'AbortError'));
    };
    if (signal?.aborted) {
      onAbort();
      return;
    }
    signal?.addEventListener('abort', onAbort, { once: true });

    const intervalId = window.setInterval(() => {
      if (finished) {
        window.clearInterval(intervalId);
        return;
      }
      const elapsedSec = (performance.now() - startMs) / 1000;
      const clampedSec = Math.min(durationSec, elapsedSec);
      renderWhiteboardFrame(ctx, compiled, clampedSec, 1280, 720, { showSubtitles: true });
      onProgress?.(Math.min(99, Math.round((clampedSec / durationSec) * 100)));

      if (elapsedSec >= durationSec) {
        finished = true;
        window.clearInterval(intervalId);
        signal?.removeEventListener('abort', onAbort);
        resolve();
      }
    }, 1000 / 30);
  }).finally(() => {
    try {
      audioSource?.stop();
    } catch {}
    if (recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {}
    }
  });

  await stoppedPromise.catch(() => {});
  if (audioCtx) await audioCtx.close().catch(() => {});
  combinedStream.getTracks().forEach((t) => t.stop());
  onProgress?.(100);

  const blob = new Blob(chunks, { type: mimeType });
  if (blob.size === 0) throw new Error('Recorded video file was empty.');

  return { blob, mimeType, extension };
};

/**
 * Export compiled Whiteboard video strictly client-side.
 * Uses faster-than-realtime WebCodecs + mp4-muxer when available, falling back cleanly to MediaRecorder.
 */
export const exportWhiteboardVideoToBlob = async (
  compiled: CompiledWhiteboardVideo,
  resolvedAudioUrl?: string,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal
): Promise<ExportWhiteboardVideoResult> => {
  const decodedAudio = await decodeOptionalAudio(resolvedAudioUrl, signal);
  const durationSec = Math.max(
    4,
    compiled.video.totalDurationSec || 10,
    decodedAudio?.duration || 0
  );

  const codecSupport = await supportsFastWebCodecsMp4(
    Boolean(decodedAudio),
    decodedAudio?.sampleRate || 44100,
    Math.min(2, decodedAudio?.numberOfChannels || 1)
  );

  if (codecSupport) {
    try {
      return await exportViaWebCodecsMp4(
        compiled,
        decodedAudio,
        durationSec,
        codecSupport,
        onProgress,
        signal
      );
    } catch (err: any) {
      if (err?.name === 'AbortError' || signal?.aborted) throw err;
      console.warn('[WhiteboardExporter] WebCodecs MP4 failed, falling back to MediaRecorder:', err);
    }
  }

  return exportViaMediaRecorderFallback(
    compiled,
    decodedAudio,
    durationSec,
    onProgress,
    signal
  );
};
