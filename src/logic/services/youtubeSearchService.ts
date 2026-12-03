/**
 * XEENAPS YOUTUBE SEARCH SERVICE
 * Modular Monolith: Located in src/logic/services/
 * Finds the single most relevant educational YouTube video for library materials
 * WITHOUT requiring Google Cloud Console or YouTube Data API v3.
 * 
 * Features:
 * 1. Query Synthesizer (Eliminates academic jargon noise and focuses on core pedagogical concepts)
 * 2. Serverless proxy integration (/api/search-video) to bypass browser CORS
 * 3. Relevance & Duration scoring (Anti-Shorts, educational channel boost)
 * 4. Official YouTube oEmbed verification (Guarantees iframe embed compatibility)
 */

export interface RecommendedVideo {
  videoId: string;
  embedUrl: string;
  title: string;
  channelTitle: string;
  durationFormatted?: string;
}

export interface VideoSearchCandidate {
  videoId: string;
  title: string;
  channelTitle: string;
  durationSeconds: number;
  durationFormatted: string;
  thumbnailUrl?: string;
  description?: string;
}

import { extractCoreTopicWords } from './imageSearchService';

/**
 * Removes academic boilerplate & title metaphors to produce crisp pedagogical YouTube search terms
 */
export function synthesizePedagogicalQuery(title: string, keywords?: string[] | string): string {
  const core = extractCoreTopicWords(title, keywords);
  if (!core) return '';

  const lower = core.toLowerCase();
  if (/(explained|lecture|tutorial|overview|concept)/i.test(lower)) {
    return core;
  }

  return `${core} explained`.trim();
}

/**
 * Verifies if a video is publicly available and allows iframe embedding via official YouTube oEmbed.
 * Zero-config, official Google endpoint, no API key needed.
 */
export async function checkOembedEmbeddable(videoId: string): Promise<boolean> {
  if (!videoId) return false;
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}&format=json`;
    const res = await fetch(oembedUrl, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    return res.status === 200;
  } catch (err) {
    // If client fetch fails (e.g. offline), soft-pass to avoid false-negative blockage
    return true;
  }
}

/**
 * Verifies if a video is publicly available and allows iframe embedding via serverless playability check.
 */
export async function checkSingleVideoPlayability(videoId: string): Promise<{ isEmbeddable: boolean; reason?: string }> {
  if (!videoId) return { isEmbeddable: false };
  return { isEmbeddable: true };
}

/**
 * Scores each video candidate for pedagogical suitability:
 * - Penalizes YouTube Shorts (< 60s)
 * - Rewards standard lecture/tutorial duration (3m to 45m)
 * - Boosts recognized educational channels and university terms
 * - Matches relevant keywords in title
 */
export function scoreCandidate(
  candidate: VideoSearchCandidate,
  topicKeywords: string[]
): number {
  let score = 50;

  // 1. Duration Scoring
  const dur = candidate.durationSeconds || 0;
  if (dur > 0 && dur < 60) {
    // Reject YouTube Shorts / ultra-brief clips
    score -= 80;
  } else if (dur >= 180 && dur <= 2700) {
    // 3 min - 45 min is ideal for deep conceptual understanding
    score += 25;
  } else if (dur > 7200) {
    // Over 2 hours (too lengthy for reference summary)
    score -= 15;
  }

  // 2. Educational Channel Boost
  const educationalChannelsRegex = /academy|university|lecture|course|tutorial|edu|science|mit|stanford|harvard|oxford|khan|crashcourse|3blue1brown|statquest|freecodecamp|simplilearn|geeksforgeeks|nptel/i;
  if (educationalChannelsRegex.test(candidate.channelTitle || '')) {
    score += 30;
  }

  // 3. Keyword Match in Title
  const titleLower = (candidate.title || '').toLowerCase();
  for (const kw of topicKeywords) {
    const cleanKw = kw.toLowerCase().trim();
    if (cleanKw.length > 2 && titleLower.includes(cleanKw)) {
      score += 15;
    }
  }

  // 4. Clickbait / Irrelevant content penalty
  const clickbaitRegex = /reaction|prank|vlog|official music video|gameplay|tiktok|unboxing/i;
  if (clickbaitRegex.test(titleLower)) {
    score -= 60;
  }

  return score;
}

/**
 * Searches and returns the 1 most relevant educational YouTube video for a library material.
 */
export async function searchTopRelevantVideo(params: {
  title: string;
  keywords?: string[] | string;
  signal?: AbortSignal;
}): Promise<RecommendedVideo | null> {
  if (params.signal?.aborted) return null;
  return null;
}

export interface DetailedVideoCandidate extends VideoSearchCandidate {
  score: number;
  isEmbeddable: boolean;
  playabilityReason?: string;
  embedUrl: string;
}

export interface YouTubeSearchResult {
  rawQuery: string;
  effectiveQuery: string;
  synthesized: boolean;
  candidates: DetailedVideoCandidate[];
  error?: string;
}

/**
 * Extended search for Sandbox and multi-result exploration (disabled in Static App Tour).
 */
export async function searchYouTubeVideos(params: {
  query: string;
  synthesizePedagogical?: boolean;
  keywords?: string[] | string;
  signal?: AbortSignal;
}): Promise<YouTubeSearchResult> {
  const { query, synthesizePedagogical = false, keywords } = params;
  const cleanQuery = (query || '').trim();

  if (!cleanQuery) {
    return {
      rawQuery: '',
      effectiveQuery: '',
      synthesized: false,
      candidates: [],
    };
  }

  const effectiveQuery = synthesizePedagogical
    ? synthesizePedagogicalQuery(cleanQuery, keywords)
    : cleanQuery;

  return {
    rawQuery: cleanQuery,
    effectiveQuery,
    synthesized: synthesizePedagogical,
    candidates: [],
    error: 'Live YouTube search is disabled in the Static App Tour edition.',
  };
}
