import { BRAND_ASSETS, SPREADSHEET_CONFIG } from '@ui/styles/assets';

export interface LandingConfig {
  exploreMaindiUrl: string;
  addOnStorageUrl: string;
  upgradeUrl: string;
  maindiLogoUrl: string;
  xeenapsLogoUrl: string;
  fetchedAt: number;
}

const DEFAULT_LANDING_CONFIG: LandingConfig = {
  exploreMaindiUrl: SPREADSHEET_CONFIG.EXPLORE_MAINDI_FALLBACK,
  addOnStorageUrl: SPREADSHEET_CONFIG.ADD_ON_STORAGE_FALLBACK,
  upgradeUrl: SPREADSHEET_CONFIG.UPGRADE_FALLBACK,
  maindiLogoUrl: BRAND_ASSETS.MAINDI_LOGO,
  xeenapsLogoUrl: BRAND_ASSETS.LOGO_FULL,
  fetchedAt: 0,
};

export const normalizeExternalHttpUrl = (rawUrl: string, fallback: string): string => {
  const cleaned = String(rawUrl || '')
    .replace(/^["']|["']$/g, '')
    .trim();
  if (!cleaned) return fallback;

  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return fallback;
  }

  const candidate = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned.replace(/^\/+/, '')}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return fallback;
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
};

export const openExternalUrl = (
  rawUrl: string,
  fallback: string = SPREADSHEET_CONFIG.EXPLORE_MAINDI_FALLBACK
): void => {
  const safeUrl = normalizeExternalHttpUrl(rawUrl, fallback);
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = safeUrl;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
};

export const getCachedLandingConfig = (): LandingConfig => DEFAULT_LANDING_CONFIG;

export const fetchLandingConfig = async (_forceRefresh = false): Promise<LandingConfig> =>
  DEFAULT_LANDING_CONFIG;
