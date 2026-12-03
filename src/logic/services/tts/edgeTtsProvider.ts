import { AudioScriptTurn } from '../../types/types';
import { TtsProvider, TtsSynthesisRequest, TtsSynthesisResult } from './types';

interface VoicePair {
  primary: string;
  secondary: string;
}

const LANGUAGE_VOICE_MAP: Record<string, VoicePair> = {
  indonesian: { primary: 'id-ID-GadisNeural', secondary: 'id-ID-ArdiNeural' },
  english: { primary: 'en-US-JennyNeural', secondary: 'en-US-GuyNeural' },
  japanese: { primary: 'ja-JP-NanamiNeural', secondary: 'ja-JP-KeitaNeural' },
  french: { primary: 'fr-FR-DeniseNeural', secondary: 'fr-FR-HenriNeural' },
  german: { primary: 'de-DE-KatjaNeural', secondary: 'de-DE-ConradNeural' },
  spanish: { primary: 'es-ES-ElviraNeural', secondary: 'es-ES-AlvaroNeural' },
  arabic: { primary: 'ar-SA-ZariyahNeural', secondary: 'ar-SA-HamedNeural' },
};

const EDGE_TTS_TIMEOUT_MS = 120000;

const resolveLanguageVoices = (language?: string): VoicePair => {
  const key = String(language || 'english').trim().toLowerCase();
  return LANGUAGE_VOICE_MAP[key] || LANGUAGE_VOICE_MAP.english;
};

const mergeAdjacentSameSpeakerTurns = (turns: AudioScriptTurn[]): AudioScriptTurn[] => {
  const merged: AudioScriptTurn[] = [];
  for (const raw of turns) {
    const text = String(raw?.text || '').trim();
    const speaker = String(raw?.speaker || 'Narrator').trim() || 'Narrator';
    if (!text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.speaker === speaker) {
      prev.text = `${prev.text} ${text}`.trim();
    } else {
      merged.push({ ...raw, speaker, text });
    }
  }
  return merged;
};

export const edgeTtsProvider: TtsProvider = {
  id: 'edge',
  label: 'Neural MP3 TTS',
  async synthesize(request: TtsSynthesisRequest): Promise<TtsSynthesisResult> {
    const normalizedTurns = mergeAdjacentSameSpeakerTurns(request.turns || []);
    if (request.signal?.aborted) {
      throw request.signal.reason ?? new DOMException('Aborted', 'AbortError');
    }
    if (normalizedTurns.length === 0) {
      throw new Error('No speakable script turns provided.');
    }
    throw new Error('Server Neural TTS is disabled in the Static App Tour edition.');
  },
};
