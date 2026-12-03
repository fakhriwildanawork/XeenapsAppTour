import { TtsProvider, TtsSynthesisRequest, TtsSynthesisResult } from './types';

export const piperTtsProvider: TtsProvider = {
  id: 'piper',
  label: 'Piper Local TTS',
  async synthesize(_request: TtsSynthesisRequest): Promise<TtsSynthesisResult> {
    throw new Error('Piper TTS server is disabled in the Static App Tour edition.');
  },
};
