import { extractTextFromFile, scanForIdentifiers } from './localExtractorService';
import { scrapeWithScrapingAnt, getActiveScrapingAntKey } from './scrapingAntService';

export interface UrlExtractionResult {
  status: 'success' | 'error';
  extractedText: string;
  detectedDoi?: string;
  detectedIsbn?: string;
  detectedIssn?: string;
  detectedPmid?: string;
  detectedArxiv?: string;
  imageView?: string;
  fileName?: string;
  contentType?: string;
  fileBlob?: Blob;
  message?: string;
}

/**
 * Helper to convert base64 string to Uint8Array
 */
const base64ToUint8Array = (base64: string): Uint8Array => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

/**
 * Extracts readable plain text from raw HTML content
 */
const extractTextFromHtml = (html: string): string => {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Remove scripts, styles, iframes, nav, footer, headers
    const elementsToRemove = doc.querySelectorAll('script, style, iframe, noscript, nav, footer, header, svg, form');
    elementsToRemove.forEach(el => el.remove());

    // Prefer main content container if available
    const mainEl = doc.querySelector('main, article, [role="main"], #content, .content, .post-content') || doc.body;
    const text = mainEl ? (mainEl.textContent || '') : (doc.body ? (doc.body.textContent || '') : '');

    // Normalize whitespace
    return text.replace(/\s+/g, ' ').replace(/\n\s*\n/g, '\n\n').trim();
  } catch (err) {
    console.warn('HTML parse error, fallback to regex strip:', err);
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
};

/**
 * Helper to sanitize input URL (extracts src from iframe snippets if pasted)
 */
export const sanitizeInputUrl = (rawInput: string): string => {
  if (!rawInput) return '';
  let trimmed = rawInput.trim();
  const iframeSrcMatch = trimmed.match(/<iframe\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    trimmed = iframeSrcMatch[1].trim();
  }
  return trimmed;
};

/**
 * URL DOCUMENT SERVICE
 * Fetches and parses public documents (Google Docs, Google Slides, Google Drive, OneDrive, direct PDFs/DOCX/PPTX, Web Articles)
 * strictly following the 2-Layer architecture (Native Fetch -> ScrapingAnt Residential).
 */
export const extractFromPublicUrl = async (
  url: string,
  signal?: AbortSignal,
  onProgress?: (percent: number) => void
): Promise<UrlExtractionResult> => {
  if (!url || !url.trim()) {
    return {
      status: 'error',
      extractedText: '',
      message: 'URL tidak boleh kosong.'
    };
  }

  const cleanUrl = sanitizeInputUrl(url);

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
  if (onProgress) onProgress(100);
  return {
    status: 'error',
    extractedText: '',
    message: 'Live URL extraction requires a backend proxy and is disabled in the Static App Tour edition.',
  };
};
