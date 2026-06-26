/**
 * Core TypeScript types and interfaces for universal-cookie-consent library
 * Defines all data structures for cookie consent management
 */

/**
 * Represents a single cookie category
 */
export interface CookieCategory {
  /** Unique identifier for the category */
  id: string;
  /** Display label for the category */
  label: string;
  /** Detailed description of what this category is for */
  description: string;
  /** Whether this category is required (cannot be disabled) */
  required: boolean;
  /** Whether this category is enabled by default */
  enabled: boolean;
  /** List of cookies in this category */
  cookies: CookieEntry[];
}

/**
 * Represents a single cookie entry
 */
export interface CookieEntry {
  /** Cookie name or pattern */
  name: string;
  /** Cookie domain */
  domain?: string;
  /** Description of the cookie */
  description?: string;
}

/**
 * Theme configuration for the consent banner
 */
export interface Theme {
  /** Primary brand color */
  primaryColor: string;
  /** Background color for banner */
  backgroundColor: string;
  /** Text color */
  textColor: string;
  /** Border color */
  borderColor: string;
  /** Primary button color */
  buttonColor: string;
  /** Primary button text color */
  buttonTextColor: string;
  /** Secondary button color */
  secondaryButtonColor: string;
  /** Secondary button text color */
  secondaryButtonTextColor: string;
  /** Border radius value */
  borderRadius: string;
  /** Font family */
  fontFamily: string;
  /** Font size base */
  fontSize: string;
  /** Enable dark mode */
  darkMode: boolean;
}

/**
 * Region-specific consent configuration
 */
export interface RegionConfig {
  /** Region identifier (e.g., 'eu', 'us-ca') */
  region: string;
  /** Region display name */
  name: string;
  /** Consent model: opt-in (banner required) or opt-out (less strict) */
  consentModel: 'opt-in' | 'opt-out';
  /** Categories available in this region */
  categories: CookieCategory[];
  /** Whether to show banner for this region */
  showBanner: boolean;
  /** Default consent state if user dismisses */
  defaultConsent: Record<string, boolean>;
}

/**
 * Main consent configuration object
 */
export interface ConsentConfig {
  /** Cookie categories */
  categories?: CookieCategory[];
  /** Banner position on screen */
  position: 'bar-bottom' | 'bar-top' | 'bottom' | 'top' | 'bottom-left' | 'bottom-right' | 'center';
  /** Theme configuration */
  theme: Theme;
  /** Language code (e.g., 'en', 'de', 'fr') */
  language: string;
  /** Manual region override (e.g., 'eu', 'us-ca') */
  region?: string;
  /** Auto-detect user region from timezone/locale */
  autoDetectRegion: boolean;
  /** Consent expiry in days */
  consentExpiry: number;
  /** Cookie name for storing consent */
  cookieName: string;
  /** Cookie domain */
  cookieDomain?: string;
  /** Cookie path */
  cookiePath: string;
  /** Cookie SameSite attribute */
  cookieSameSite: 'Strict' | 'Lax' | 'None';
  /** Use secure flag for cookies */
  cookieSecure: boolean;
  /** Custom translations */
  translations?: Record<string, string>;
  /** Callback when consent changes */
  onConsentChange?: (state: ConsentState) => void;
  /** Callback when banner opens */
  onBannerOpen?: () => void;
  /** Callback when banner closes */
  onBannerClose?: () => void;
  /** Privacy policy URL */
  privacyPolicyUrl?: string;
  /** Custom CSS to append */
  customCSS?: string;
  /** Show "Powered by" attribution link */
  showPoweredBy: boolean;
  /** WCAG 2.2 AA compliance mode */
  a11y: {
    /** Enable keyboard navigation */
    keyboardNav: boolean;
    /** Screen reader announcements */
    announcements: boolean;
    /** Focus management */
    focusManagement: boolean;
    /** Focus indicator width in pixels (WCAG 2.2) */
    focusIndicatorWidth: number;
    /** Focus indicator color (WCAG 2.2) */
    focusIndicatorColor: string;
    /** Minimum target size in pixels (WCAG 2.2) */
    minimumTargetSize: number;
  };
  /** Google Consent Mode v2 integration */
  googleConsentMode: {
    enabled: boolean;
    dataLayerName: string;
  };
  /** IAB TCF v2.2 integration */
  tcf: {
    enabled: boolean;
    cmpId?: number;
    cmpVersion?: number;
  };
  /** Enable RTL layout */
  rtl: boolean;
  /** Enable animations */
  animations: boolean;
}

/**
 * Current consent state
 */
export interface ConsentState {
  /** Map of category ID to consent value */
  categories: Record<string, boolean>;
  /** Timestamp when consent was given */
  timestamp: number;
  /** Consent version */
  version: string;
  /** Region for which consent was given */
  region: string;
  /** Whether GPC signal was detected */
  gpcDetected: boolean;
}

/**
 * Compliance validation result
 */
export interface ValidationResult {
  /** Whether consent is valid */
  valid: boolean;
  /** Validation errors */
  errors: string[];
  /** Validation warnings */
  warnings: string[];
}

/**
 * Compliance report
 */
export interface ComplianceReport {
  /** Overall compliance status */
  compliant: boolean;
  /** Region */
  region: string;
  /** Required categories that are accepted */
  requiredAccepted: boolean;
  /** Consent not expired */
  notExpired: boolean;
  /** Version matches */
  versionMatch: boolean;
  /** Valid timestamp */
  validTimestamp: boolean;
  /** Additional details */
  details: string[];
}

/**
 * Consent event emitted from banner
 */
export interface ConsentEvent {
  /** Event type */
  type: 'updated' | 'accepted' | 'rejected' | 'opened' | 'closed';
  /** Current consent state */
  categories: Record<string, boolean>;
  /** Timestamp of event */
  timestamp: number;
}

/**
 * Audit record for compliance export
 */
export interface ConsentRecord {
  /** Consent state */
  consent: ConsentState;
  /** Region */
  region: string;
  /** User agent */
  userAgent: string;
  /** IP address (if collected - recommended against) */
  ipAddress?: string;
  /** Timestamp */
  timestamp: number;
  /** Version */
  version: string;
}

/**
 * Region detection result
 */
export interface RegionInfo {
  /** Detected region code */
  region: string;
  /** Region name */
  name: string;
  /** Confidence level (0-1) */
  confidence: number;
  /** Detection method */
  method: 'timezone' | 'locale' | 'header' | 'manual';
}

/**
 * TCF Integration configuration
 */
export interface TCFIntegration {
  /** Enable TCF */
  enabled: boolean;
  /** CMP ID for IAB */
  cmpId?: number;
  /** CMP Version */
  cmpVersion?: number;
  /** Map of category to TCF purposes */
  purposeMapping: Record<string, number[]>;
}

/**
 * Google Consent Mode configuration
 */
export interface GoogleConsentModeConfig {
  /** Enable Google Consent Mode */
  enabled: boolean;
  /** Data layer name (default: 'dataLayer') */
  dataLayerName: string;
}

/**
 * Translation keys type
 */
export type TranslationKey =
  | 'title'
  | 'description'
  | 'acceptAll'
  | 'rejectAll'
  | 'savePreferences'
  | 'managePreferences'
  | 'necessary'
  | 'functional'
  | 'analytics'
  | 'marketing'
  | 'social_media'
  | 'necessary_description'
  | 'functional_description'
  | 'analytics_description'
  | 'marketing_description'
  | 'social_media_description'
  | 'privacyPolicy'
  | 'poweredBy'
  | 'cookiePreferences'
  | 'readMore'
  | 'close'
  | 'allowAll'
  | 'denyAll'
  | 'customise';

/**
 * Translation object type
 */
export type Translations = Record<TranslationKey, string>;
