/**
 * Region detection utilities
 * Detects user region from timezone, locale, and other signals
 */

import type { RegionInfo } from '../types/index.js';

/**
 * Timezone to region mapping
 */
const TIMEZONE_REGION_MAP: Record<string, string> = {
  // Europe - GDPR
  'Europe/London': 'uk',
  'Europe/Paris': 'eu',
  'Europe/Berlin': 'eu',
  'Europe/Amsterdam': 'eu',
  'Europe/Brussels': 'eu',
  'Europe/Vienna': 'eu',
  'Europe/Prague': 'eu',
  'Europe/Budapest': 'eu',
  'Europe/Warsaw': 'eu',
  'Europe/Rome': 'eu',
  'Europe/Madrid': 'eu',
  'Europe/Lisbon': 'eu',
  'Europe/Athens': 'eu',
  'Europe/Istanbul': 'eu',
  'Europe/Moscow': 'eu',
  'Europe/Dublin': 'eu',
  'Europe/Zurich': 'eu',
  'Europe/Stockholm': 'eu',
  'Europe/Helsinki': 'eu',
  'Europe/Copenhagen': 'eu',
  'Europe/Oslo': 'eu',

  // Americas
  'America/Los_Angeles': 'us-ca',
  'America/San_Francisco': 'us-ca',
  'America/Denver': 'us',
  'America/Chicago': 'us',
  'America/New_York': 'us',
  'America/Toronto': 'ca',
  'America/Mexico_City': 'mx',
  'America/Sao_Paulo': 'br',
  'America/Buenos_Aires': 'ar',

  // Asia Pacific
  'Asia/Tokyo': 'jp',
  'Asia/Seoul': 'kr',
  'Asia/Shanghai': 'cn',
  'Asia/Hong_Kong': 'cn',
  'Asia/Bangkok': 'th',
  'Asia/Singapore': 'sg',
  'Asia/Jakarta': 'id',
  'Asia/Kolkata': 'in',
  'Asia/Dubai': 'ae',
  'Australia/Sydney': 'au',
  'Australia/Melbourne': 'au',
  'Pacific/Auckland': 'nz',

  // Africa
  'Africa/Johannesburg': 'za',
  'Africa/Cairo': 'eg',
};

/**
 * Language code to region mapping (fallback)
 */
const LANGUAGE_REGION_MAP: Record<string, string> = {
  'en-GB': 'uk',
  'de': 'eu',
  'de-DE': 'eu',
  'de-AT': 'eu',
  'de-CH': 'eu',
  'fr': 'eu',
  'fr-FR': 'eu',
  'fr-BE': 'eu',
  'fr-CH': 'eu',
  'it': 'eu',
  'it-IT': 'eu',
  'es': 'eu',
  'es-ES': 'eu',
  'pt': 'br',
  'pt-BR': 'br',
  'pt-PT': 'eu',
  'nl': 'eu',
  'nl-NL': 'eu',
  'pl': 'eu',
  'pl-PL': 'eu',
  'ja': 'jp',
  'ja-JP': 'jp',
  'ko': 'kr',
  'ko-KR': 'kr',
  'zh': 'cn',
  'zh-CN': 'cn',
  'th': 'th',
  'th-TH': 'th',
  'en-SG': 'sg',
  'en-IN': 'in',
  'en-AE': 'ae',
  'en-AU': 'au',
  'en-NZ': 'nz',
  'en-ZA': 'za',
};

/**
 * Region information display names
 */
const REGION_DISPLAY_NAMES: Record<string, string> = {
  'eu': 'European Union',
  'uk': 'United Kingdom',
  'us': 'United States',
  'us-ca': 'California, USA',
  'ca': 'Canada',
  'br': 'Brazil',
  'mx': 'Mexico',
  'ar': 'Argentina',
  'jp': 'Japan',
  'kr': 'South Korea',
  'cn': 'China',
  'in': 'India',
  'th': 'Thailand',
  'sg': 'Singapore',
  'id': 'Indonesia',
  'ae': 'United Arab Emirates',
  'au': 'Australia',
  'nz': 'New Zealand',
  'za': 'South Africa',
  'eg': 'Egypt',
};

/**
 * Detects user region from Intl API timezone
 * Falls back to locale if timezone detection fails
 *
 * @returns Promise resolving to detected region info
 */
export async function detectRegion(): Promise<RegionInfo> {
  // Try timezone detection first
  const timezone = getTimezone();
  if (timezone && TIMEZONE_REGION_MAP[timezone]) {
    const region = TIMEZONE_REGION_MAP[timezone];
    return {
      region,
      name: REGION_DISPLAY_NAMES[region] || region,
      confidence: 0.9,
      method: 'timezone',
    };
  }

  // Fallback to language/locale
  const locale = navigator.language || (navigator as any).userLanguage;
  if (locale && LANGUAGE_REGION_MAP[locale]) {
    const region = LANGUAGE_REGION_MAP[locale];
    return {
      region,
      name: REGION_DISPLAY_NAMES[region] || region,
      confidence: 0.7,
      method: 'locale',
    };
  }

  // Last resort: try to match language code only
  const langCode = locale?.split('-')[0];
  if (langCode) {
    for (const [lang, region] of Object.entries(LANGUAGE_REGION_MAP)) {
      if (lang.startsWith(langCode)) {
        return {
          region,
          name: REGION_DISPLAY_NAMES[region] || region,
          confidence: 0.5,
          method: 'locale',
        };
      }
    }
  }

  // Default to global/rest of world
  return {
    region: 'default',
    name: 'Rest of World',
    confidence: 0,
    method: 'locale',
  };
}

/**
 * Detects Global Privacy Control (GPC) signal
 * https://globalprivacycontrol.org/
 *
 * @returns True if GPC signal is enabled
 */
export function isGPCEnabled(): boolean {
  // Check navigator.globalPrivacyControl property
  if (typeof navigator !== 'undefined') {
    const nav = navigator as any;
    if (nav.globalPrivacyControl === true) {
      return true;
    }
  }

  // Check DNT header interpretation (legacy)
  if (typeof navigator !== 'undefined') {
    const nav = navigator as any;
    if (nav.doNotTrack === '1') {
      return true;
    }
  }

  return false;
}

/**
 * Gets user's timezone from Intl API
 * This is the most reliable way to detect timezone in browsers
 *
 * @returns Timezone string or null if detection fails
 */
export function getTimezone(): string | null {
  try {
    // Use Intl.DateTimeFormat to get timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return timezone || null;
  } catch {
    return null;
  }
}

/**
 * Gets user's locale/language
 *
 * @returns Language string (e.g., 'en-US')
 */
export function getLocale(): string {
  if (typeof navigator !== 'undefined') {
    const nav = navigator as any;
    return nav.language || nav.userLanguage || 'en-US';
  }
  return 'en-US';
}

/**
 * Manual region override (e.g., for testing or user selection)
 */
let manualRegion: string | null = null;

/**
 * Sets manual region override
 *
 * @param region Region code to override with
 */
export function setRegionOverride(region: string | null): void {
  manualRegion = region;
}

/**
 * Gets manual region override if set
 *
 * @returns Region code or null
 */
export function getRegionOverride(): string | null {
  return manualRegion;
}

/**
 * Resets manual region override
 */
export function clearRegionOverride(): void {
  manualRegion = null;
}

/**
 * Gets region with manual override applied
 *
 * @param detectedRegion Region detected automatically
 * @returns Final region (manual override if set, otherwise detected)
 */
export function getEffectiveRegion(detectedRegion: string): string {
  return manualRegion || detectedRegion;
}
