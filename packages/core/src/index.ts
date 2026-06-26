/**
 * Universal Cookie Consent - Main Entry Point
 * Framework-agnostic cookie consent banner library
 * Complies with GDPR, CCPA/CPRA, LGPD, PIPL, PIPA, PDPA, POPIA, UK GDPR
 */

import type {
  ConsentConfig,
  ConsentState,
  RegionConfig,
} from './types/index.js';
import { CookieBanner } from './components/banner.js';
import { FloatingConsentButton } from './components/floating-button.js';
import { ConsentStorage } from './storage/consent-storage.js';
import { ConsentValidator } from './compliance/consent-validator.js';
import { GoogleConsentModeIntegration } from './compliance/gcm-integration.js';
import { TCFIntegrationManager } from './compliance/tcf-integration.js';
import { detectRegion, isGPCEnabled } from './utils/region-detector.js';
import { getRegionConfig } from './utils/region-configs.js';
import { DEFAULT_TRANSLATIONS } from './i18n/translations.js';

const VERSION = '1.0.0';

/**
 * Main CookieConsent facade class
 * Provides simple API for initializing and managing cookie consent
 */
export class CookieConsent {
  private config: ConsentConfig;
  private banner: CookieBanner | null = null;
  private floatingButton: FloatingConsentButton | null = null;
  private storage: ConsentStorage;
  private gcmIntegration: GoogleConsentModeIntegration | null = null;
  private tcfIntegration: TCFIntegrationManager | null = null;
  private regionConfig: RegionConfig | null = null;

  /**
   * Creates a new CookieConsent instance
   *
   * @param config Consent configuration
   */
  private constructor(config: ConsentConfig) {
    this.config = this.normalizeConfig(config);
    this.storage = new ConsentStorage({
      name: this.config.cookieName,
      domain: this.config.cookieDomain,
      path: this.config.cookiePath,
      expiry: this.config.consentExpiry,
      sameSite: this.config.cookieSameSite,
      secure: this.config.cookieSecure,
    });
  }

  /**
   * Initializes and renders the consent banner
   * This is the main entry point for the library
   */
  public async init(): Promise<void> {
    try {
      // Detect region if needed
      if (this.config.autoDetectRegion && !this.config.region) {
        const detected = await detectRegion();
        this.config.region = detected.region;
      }

      // Get region config
      this.regionConfig = getRegionConfig(this.config.region || 'default');

      // Check for saved consent
      const savedConsent = this.storage.load();

      if (savedConsent) {
        // Validate saved consent
        const validation = ConsentValidator.validateConsent(
          savedConsent,
          this.regionConfig,
          this.config.consentExpiry
        );

        if (validation.valid) {
          // Use saved consent
          this.applyConsent(savedConsent);
          return;
        }
      }

      // Check GPC signal
      const gpcEnabled = isGPCEnabled();

      // Determine if banner should show
      if (this.regionConfig.showBanner || gpcEnabled) {
        // Create and show banner
        this.createBanner();
        this.banner?.render();
      } else {
        // Use default consent for region
        const defaultConsent = this.createDefaultConsent();
        this.applyConsent(defaultConsent);
      }
    } catch (error) {
      console.error('Failed to initialize CookieConsent:', error);
    }
  }

  /**
   * Gets current consent state
   */
  public getConsent(): ConsentState | null {
    return this.banner?.getConsentState() || this.storage.load();
  }

  /**
   * Updates consent state
   */
  public updateConsent(categories: Record<string, boolean>): void {
    if (this.banner) {
      this.banner.updateConsent(categories);
    } else {
      const newConsent = this.createNewConsent(categories);
      this.applyConsent(newConsent);
    }
  }

  /**
   * Accepts all categories
   */
  public acceptAll(): void {
    if (this.banner) {
      this.banner.acceptAll();
    } else {
      const consent = this.getConsent();
      if (consent) {
        const allAccepted: Record<string, boolean> = {};
        for (const category of Object.keys(consent.categories)) {
          allAccepted[category] = true;
        }
        this.updateConsent(allAccepted);
      }
    }
  }

  /**
   * Rejects all non-required categories
   */
  public rejectAll(): void {
    if (this.banner) {
      this.banner.rejectAll();
    } else {
      const consent = this.getConsent();
      if (consent) {
        const onlyRequired: Record<string, boolean> = {};
        for (const category of Object.keys(consent.categories)) {
          const isRequired = this.config.categories?.find(
            (c) => c.id === category
          )?.required || false;
          onlyRequired[category] = isRequired;
        }
        this.updateConsent(onlyRequired);
      }
    }
  }

  /**
   * Resets consent state
   */
  public resetConsent(): void {
    this.storage.clear();
    this.banner?.destroy();
    this.banner = null;
    void this.init();
  }

  /**
   * Registers event listener
   */
  public on(
    eventType: 'updated' | 'accepted' | 'rejected' | 'opened' | 'closed',
    handler: (event: any) => void
  ): () => void {
    if (this.banner) {
      return this.banner.on(eventType, handler);
    }
    return () => { /* no-op */ };
  }

  /**
   * Shows the consent banner
   */
  public showBanner(): void {
    if (!this.banner) {
      this.createBanner();
    }
    this.banner?.show();
  }

  /**
   * Hides the consent banner
   */
  public hideBanner(): void {
    this.banner?.hide();
  }

  /**
   * Shows the floating preferences button
   */
  public showFloatingButton(): void {
    if (!this.floatingButton) {
      this.floatingButton = new FloatingConsentButton({
        position: 'bottom-right',
        label: 'Cookie Preferences',
        onClick: () => this.showBanner(),
      });
    }
    this.floatingButton.render();
    this.floatingButton.show();
  }

  /**
   * Hides the floating preferences button
   */
  public hideFloatingButton(): void {
    this.floatingButton?.hide();
  }

  /**
   * Exports consent for audit/compliance as JSON
   */
  public export(): string {
    return this.storage.exportAsJSON();
  }

  /**
   * Exports consent as CSV
   */
  public exportCSV(): string {
    return this.storage.exportAsCSV();
  }

  /**
   * Gets compliance status
   */
  public getComplianceStatus(): any {
    const consent = this.getConsent();
    if (!consent || !this.regionConfig) {
      return null;
    }
    return ConsentValidator.getComplianceStatus(
      consent,
      this.regionConfig,
      this.config.consentExpiry
    );
  }

  /**
   * Checks if a category is allowed
   */
  public isCategoryAllowed(categoryId: string): boolean {
    const consent = this.getConsent();
    if (!consent) {
      return false;
    }
    return ConsentValidator.isCategoryAllowed(consent, categoryId);
  }

  /**
   * Destroys the consent manager
   */
  public destroy(): void {
    this.banner?.destroy();
    this.floatingButton?.destroy();
  }

  /**
   * Creates banner instance
   */
  private createBanner(): void {
    if (this.banner) {
      return;
    }

    const savedConsent = this.storage.load();
    this.banner = new CookieBanner(this.config, savedConsent || undefined);

    // Setup event handlers
    this.banner.on('updated', (event) => {
      if (event.categories) {
        this.storage.save({
          categories: event.categories,
          timestamp: event.timestamp,
          version: VERSION,
          region: this.config.region || 'default',
          gpcDetected: isGPCEnabled(),
        });
        this.updateIntegrations(event.categories);
        if (this.config.onConsentChange) {
          const state = this.banner?.getConsentState();
          if (state) {
            this.config.onConsentChange(state);
          }
        }
      }
    });

    this.banner.on('accepted', () => {
      if (this.config.onConsentChange) {
        const state = this.banner?.getConsentState();
        if (state) {
          this.config.onConsentChange(state);
        }
      }
    });

    this.banner.on('rejected', () => {
      if (this.config.onConsentChange) {
        const state = this.banner?.getConsentState();
        if (state) {
          this.config.onConsentChange(state);
        }
      }
    });
  }

  /**
   * Applies consent state
   */
  private applyConsent(consent: ConsentState): void {
    this.storage.save(consent);
    if (this.banner) {
      this.banner.setConsentState(consent);
    }
    this.updateIntegrations(consent.categories);
    if (this.config.onConsentChange) {
      this.config.onConsentChange(consent);
    }
  }

  /**
   * Updates compliance integrations with consent state
   */
  private updateIntegrations(_categories: Record<string, boolean>): void {
    // Update Google Consent Mode
    if (this.config.googleConsentMode?.enabled) {
      if (!this.gcmIntegration) {
        this.gcmIntegration = new GoogleConsentModeIntegration(
          this.config.googleConsentMode
        );
      }
      const consent = this.getConsent();
      if (consent) {
        this.gcmIntegration.updateConsentMode(consent);
      }
    }

    // Update TCF
    if (this.config.tcf?.enabled) {
      if (!this.tcfIntegration) {
        this.tcfIntegration = new TCFIntegrationManager(
          this.config.tcf as any
        );
      }
      const consent = this.getConsent();
      if (consent) {
        this.tcfIntegration.updateTCData(consent);
      }
    }
  }

  /**
   * Creates default consent state for region
   */
  private createDefaultConsent(): ConsentState {
    return {
      categories: this.regionConfig?.defaultConsent || {},
      timestamp: Date.now(),
      version: VERSION,
      region: this.config.region || 'default',
      gpcDetected: isGPCEnabled(),
    };
  }

  /**
   * Creates new consent state from categories
   */
  private createNewConsent(categories: Record<string, boolean>): ConsentState {
    return {
      categories,
      timestamp: Date.now(),
      version: VERSION,
      region: this.config.region || 'default',
      gpcDetected: isGPCEnabled(),
    };
  }

  /**
   * Normalizes configuration with defaults
   */
  private normalizeConfig(config: ConsentConfig): ConsentConfig {
    const defaultTheme = {
      primaryColor: '#1f2937',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      borderColor: '#e5e7eb',
      buttonColor: '#2563eb',
      buttonTextColor: '#ffffff',
      secondaryButtonColor: '#e5e7eb',
      secondaryButtonTextColor: '#1f2937',
      borderRadius: '0.5rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto',
      fontSize: '14px',
      darkMode: false,
    };

    const defaultA11y = {
      keyboardNav: true,
      announcements: true,
      focusManagement: true,
    };

    return {
      position: config.position || 'bar-bottom',
      theme: { ...defaultTheme, ...config.theme },
      language: config.language || 'en',
      autoDetectRegion: config.autoDetectRegion !== false,
      consentExpiry: config.consentExpiry || 365,
      cookieName: config.cookieName || '__uc_consent',
      cookiePath: config.cookiePath || '/',
      cookieSameSite: config.cookieSameSite || 'Lax',
      cookieSecure: config.cookieSecure !== false,
      cookieDomain: config.cookieDomain,
      translations: config.translations || DEFAULT_TRANSLATIONS,
      categories: config.categories || [],
      showPoweredBy: config.showPoweredBy !== false,
      a11y: { ...defaultA11y, ...config.a11y },
      googleConsentMode: config.googleConsentMode || {
        enabled: false,
        dataLayerName: 'dataLayer',
      },
      tcf: config.tcf || { enabled: false },
      rtl: config.rtl || false,
      animations: config.animations !== false,
      region: config.region,
      privacyPolicyUrl: config.privacyPolicyUrl,
      customCSS: config.customCSS,
      onConsentChange: config.onConsentChange,
      onBannerOpen: config.onBannerOpen,
      onBannerClose: config.onBannerClose,
    };
  }

  /**
   * Creates a new CookieConsent instance
   */
  public static create(config: ConsentConfig): CookieConsent {
    return new CookieConsent(config);
  }

  /**
   * Auto-initializes from data attributes on script tag
   */
  public static autoInit(): void {
    if (typeof document === 'undefined') {
      return;
    }

    const script = document.currentScript;
    if (!script) {
      return;
    }

    const configJson = script.getAttribute('data-uc-config');
    if (!configJson) {
      return;
    }

    try {
      const config = JSON.parse(configJson);
      const consent = CookieConsent.create(config);
      void consent.init();
    } catch (error) {
      console.error('Failed to auto-init CookieConsent:', error);
    }
  }
}

// Export all types and utilities
export type {
  ConsentConfig,
  ConsentState,
  Theme,
  RegionConfig,
  CookieCategory,
  ValidationResult,
  ComplianceReport,
} from './types/index.js';

export { CookieBanner } from './components/banner.js';
export { FloatingConsentButton } from './components/floating-button.js';
export { ConsentStorage } from './storage/consent-storage.js';
export { ConsentValidator } from './compliance/consent-validator.js';
export { GoogleConsentModeIntegration } from './compliance/gcm-integration.js';
export { TCFIntegrationManager } from './compliance/tcf-integration.js';
export { detectRegion, isGPCEnabled } from './utils/region-detector.js';
export { getRegionConfig, REGION_CONFIGS } from './utils/region-configs.js';
export { getTranslationManager, t } from './i18n/translations.js';
export { injectBannerStyles, removeBannerStyles, applyTheme } from './styles/banner-styles.js';

// Version export
export const version = VERSION;

// Default export
export default CookieConsent;
