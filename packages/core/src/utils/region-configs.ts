/**
 * Pre-built region configurations
 * Defines consent models and requirements for different jurisdictions
 */

import type { RegionConfig, CookieCategory } from '../types/index.js';

/**
 * Default cookie categories used across regions
 */
const defaultCategories: Record<string, CookieCategory> = {
  necessary: {
    id: 'necessary',
    label: 'Necessary',
    description:
      'Essential cookies required for website functionality. These cookies cannot be disabled.',
    required: true,
    enabled: true,
    cookies: [
      {
        name: '__Host-session',
        domain: 'example.com',
        description: 'Session management',
      },
      {
        name: '_csrf',
        description: 'CSRF protection',
      },
      {
        name: 'consent_state',
        description: 'Cookie consent state',
      },
    ],
  },
  functional: {
    id: 'functional',
    label: 'Functional',
    description:
      'Cookies that enhance functionality and personalization of the website.',
    required: false,
    enabled: true,
    cookies: [
      {
        name: 'ui_preferences',
        description: 'User interface preferences (theme, language)',
      },
      {
        name: 'accessibility_settings',
        description: 'Accessibility settings',
      },
    ],
  },
  analytics: {
    id: 'analytics',
    label: 'Analytics',
    description:
      'Cookies used to understand how visitors use the website and help improve it.',
    required: false,
    enabled: false,
    cookies: [
      {
        name: '_ga',
        domain: '.example.com',
        description: 'Google Analytics - User ID',
      },
      {
        name: '_ga_*',
        description: 'Google Analytics - Session ID',
      },
      {
        name: 'mixpanel',
        description: 'Mixpanel analytics',
      },
    ],
  },
  marketing: {
    id: 'marketing',
    label: 'Marketing',
    description:
      'Cookies used for marketing purposes, including tracking conversions and advertising.',
    required: false,
    enabled: false,
    cookies: [
      {
        name: 'fbp',
        description: 'Facebook Pixel - Browser ID',
      },
      {
        name: 'fbc',
        description: 'Facebook Pixel - Click ID',
      },
      {
        name: '_fbp',
        description: 'Facebook tracking',
      },
      {
        name: 'goog_pem_conversion',
        description: 'Google Ads conversion tracking',
      },
    ],
  },
  social_media: {
    id: 'social_media',
    label: 'Social Media',
    description:
      'Cookies used by social media platforms to track your activity and show personalized content.',
    required: false,
    enabled: false,
    cookies: [
      {
        name: 'twitter:syndication:*',
        description: 'Twitter widget tracking',
      },
      {
        name: 'li_sugr',
        description: 'LinkedIn tracking',
      },
      {
        name: '__Secure-3PSIDCC',
        description: 'Google third-party tracking',
      },
    ],
  },
};

/**
 * EU (GDPR) - Opt-in model
 */
export const EU_CONFIG: RegionConfig = {
  region: 'eu',
  name: 'European Union',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    social_media: false,
  },
};

/**
 * UK (UK GDPR) - Opt-in model
 */
export const UK_CONFIG: RegionConfig = {
  region: 'uk',
  name: 'United Kingdom',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    social_media: false,
  },
};

/**
 * California (CCPA/CPRA) - Opt-out model
 */
export const US_CA_CONFIG: RegionConfig = {
  region: 'us-ca',
  name: 'California',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
    social_media: true,
  },
};

/**
 * Other US states - Minimal enforcement
 */
export const US_CONFIG: RegionConfig = {
  region: 'us',
  name: 'United States',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
    social_media: true,
  },
};

/**
 * Canada (PIPEDA/CASL) - Opt-in model
 */
export const CA_CONFIG: RegionConfig = {
  region: 'ca',
  name: 'Canada',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    social_media: false,
  },
};

/**
 * Brazil (LGPD) - Opt-in model
 */
export const BR_CONFIG: RegionConfig = {
  region: 'br',
  name: 'Brazil',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    social_media: false,
  },
};

/**
 * Mexico - Minimal regulation
 */
export const MX_CONFIG: RegionConfig = {
  region: 'mx',
  name: 'Mexico',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  },
};

/**
 * Japan (APPI) - Opt-in model
 */
export const JP_CONFIG: RegionConfig = {
  region: 'jp',
  name: 'Japan',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

/**
 * South Korea (PIPA) - Opt-in model
 */
export const KR_CONFIG: RegionConfig = {
  region: 'kr',
  name: 'South Korea',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    social_media: false,
  },
};

/**
 * China (PIPL) - Opt-in model (strict)
 */
export const CN_CONFIG: RegionConfig = {
  region: 'cn',
  name: 'China',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
  },
};

/**
 * India (DPDP Act) - Opt-in model
 */
export const IN_CONFIG: RegionConfig = {
  region: 'in',
  name: 'India',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

/**
 * Thailand (PDPA) - Opt-in model
 */
export const TH_CONFIG: RegionConfig = {
  region: 'th',
  name: 'Thailand',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

/**
 * Singapore - Opt-in model
 */
export const SG_CONFIG: RegionConfig = {
  region: 'sg',
  name: 'Singapore',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

/**
 * Indonesia - Minimal regulation
 */
export const ID_CONFIG: RegionConfig = {
  region: 'id',
  name: 'Indonesia',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  },
};

/**
 * United Arab Emirates - Minimal regulation
 */
export const AE_CONFIG: RegionConfig = {
  region: 'ae',
  name: 'United Arab Emirates',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  },
};

/**
 * Australia - Minimal regulation
 */
export const AU_CONFIG: RegionConfig = {
  region: 'au',
  name: 'Australia',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  },
};

/**
 * New Zealand - Minimal regulation
 */
export const NZ_CONFIG: RegionConfig = {
  region: 'nz',
  name: 'New Zealand',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
  },
};

/**
 * South Africa (POPIA) - Opt-in model
 */
export const ZA_CONFIG: RegionConfig = {
  region: 'za',
  name: 'South Africa',
  consentModel: 'opt-in',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
  ],
  showBanner: true,
  defaultConsent: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

/**
 * Default/Rest of World - Opt-out model
 */
export const DEFAULT_CONFIG: RegionConfig = {
  region: 'default',
  name: 'Rest of World',
  consentModel: 'opt-out',
  categories: [
    defaultCategories.necessary,
    defaultCategories.functional,
    defaultCategories.analytics,
    defaultCategories.marketing,
    defaultCategories.social_media,
  ],
  showBanner: false,
  defaultConsent: {
    necessary: true,
    functional: true,
    analytics: true,
    marketing: true,
    social_media: true,
  },
};

/**
 * Map of all region configs
 */
export const REGION_CONFIGS: Record<string, RegionConfig> = {
  eu: EU_CONFIG,
  uk: UK_CONFIG,
  'us-ca': US_CA_CONFIG,
  us: US_CONFIG,
  ca: CA_CONFIG,
  br: BR_CONFIG,
  mx: MX_CONFIG,
  jp: JP_CONFIG,
  kr: KR_CONFIG,
  cn: CN_CONFIG,
  in: IN_CONFIG,
  th: TH_CONFIG,
  sg: SG_CONFIG,
  id: ID_CONFIG,
  ae: AE_CONFIG,
  au: AU_CONFIG,
  nz: NZ_CONFIG,
  za: ZA_CONFIG,
  default: DEFAULT_CONFIG,
};

/**
 * Gets region config by region code
 *
 * @param regionCode Region code (e.g., 'eu', 'us-ca')
 * @returns RegionConfig or default if not found
 */
export function getRegionConfig(regionCode: string): RegionConfig {
  return REGION_CONFIGS[regionCode] || DEFAULT_CONFIG;
}

/**
 * Gets all available region configs
 *
 * @returns Map of all region configs
 */
export function getAllRegionConfigs(): Record<string, RegionConfig> {
  return { ...REGION_CONFIGS };
}
