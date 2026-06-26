/**
 * Google Consent Mode v2 integration
 * Maps cookie consent to Google's consent types
 */

import type { ConsentState, GoogleConsentModeConfig } from '../types/index.js';

/**
 * Google Consent Mode v2 consent types
 */
export interface GoogleConsentTypes {
  ad_storage: 'granted' | 'denied';
  analytics_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
  functionality_storage: 'granted' | 'denied';
  personalization_storage: 'granted' | 'denied';
  security_storage: 'granted' | 'denied';
}

/**
 * Manages Google Consent Mode v2 integration
 */
export class GoogleConsentModeIntegration {
  private config: GoogleConsentModeConfig;

  /**
   * Creates a new Google Consent Mode integration
   *
   * @param config Google Consent Mode configuration
   */
  constructor(config: GoogleConsentModeConfig) {
    this.config = config;
  }

  /**
   * Updates Google Consent Mode with current consent state
   * Pushes consent state to Google's data layer / gtag
   *
   * @param consentState Current consent state
   */
  public updateConsentMode(consentState: ConsentState): void {
    if (!this.config.enabled) {
      return;
    }

    try {
      // Map cookie consent to Google consent types
      const googleConsent = this.mapToGoogleConsentTypes(consentState);

      // Push to Google's data layer
      this.pushToDataLayer(googleConsent);

      // Also update gtag if available
      this.updateGtag(googleConsent);
    } catch (error) {
      console.warn('Failed to update Google Consent Mode:', error);
    }
  }

  /**
   * Maps cookie categories to Google Consent Mode types
   *
   * @param consentState Consent state
   * @returns Google Consent Mode types
   */
  private mapToGoogleConsentTypes(consentState: ConsentState): GoogleConsentTypes {
    const marketing = consentState.categories.marketing === true ? 'granted' : 'denied';
    const analytics = consentState.categories.analytics === true ? 'granted' : 'denied';
    const functional = consentState.categories.functional === true ? 'granted' : 'denied';
    const necessary = consentState.categories.necessary === true ? 'granted' : 'denied';
    const socialMedia =
      consentState.categories.social_media === true ? 'granted' : 'denied';

    return {
      // Ad storage - controlled by marketing
      ad_storage: marketing,

      // Analytics storage - controlled by analytics
      analytics_storage: analytics,

      // Ad user data - controlled by marketing
      ad_user_data: marketing,

      // Ad personalization - controlled by marketing
      ad_personalization: marketing,

      // Functionality storage - controlled by functional
      functionality_storage: functional,

      // Personalization storage - social media controls personalization
      personalization_storage: socialMedia,

      // Security storage - always granted (necessary)
      security_storage: necessary,
    };
  }

  /**
   * Pushes consent to Google's data layer
   *
   * @param googleConsent Google Consent Mode types
   */
  private pushToDataLayer(googleConsent: GoogleConsentTypes): void {
    if (typeof window === 'undefined') {
      return;
    }

    const dataLayerName = this.config.dataLayerName || 'dataLayer';
    let dataLayer = (window as any)[dataLayerName] || [];

    // Ensure dataLayer is an array
    if (!Array.isArray(dataLayer)) {
      (window as any)[dataLayerName] = [dataLayer];
      dataLayer = (window as any)[dataLayerName];
    }

    // Push consent update
    dataLayer.push({
      event: 'consent_update',
      'ad_storage': googleConsent.ad_storage,
      'analytics_storage': googleConsent.analytics_storage,
      'ad_user_data': googleConsent.ad_user_data,
      'ad_personalization': googleConsent.ad_personalization,
      'functionality_storage': googleConsent.functionality_storage,
      'personalization_storage': googleConsent.personalization_storage,
      'security_storage': googleConsent.security_storage,
    });
  }

  /**
   * Updates gtag consent command if gtag is available
   *
   * @param googleConsent Google Consent Mode types
   */
  private updateGtag(googleConsent: GoogleConsentTypes): void {
    if (typeof window === 'undefined') {
      return;
    }

    const gtag = (window as any).gtag;
    if (typeof gtag === 'function') {
      // Use gtag's consent command
      gtag('consent', 'update', {
        ad_storage: googleConsent.ad_storage,
        analytics_storage: googleConsent.analytics_storage,
        ad_user_data: googleConsent.ad_user_data,
        ad_personalization: googleConsent.ad_personalization,
        functionality_storage: googleConsent.functionality_storage,
        personalization_storage: googleConsent.personalization_storage,
        security_storage: googleConsent.security_storage,
      });
    }
  }

  /**
   * Gets current Google Consent Mode status
   *
   * @returns Current Google Consent Mode state or null
   */
  public getCurrentStatus(): GoogleConsentTypes | null {
    if (typeof window === 'undefined') {
      return null;
    }

    try {
      // Try to get current consent from gtag if available
      const gtag = (window as any).gtag;
      if (typeof gtag === 'function') {
        // Note: gtag doesn't expose current consent state directly
        // This would need to be tracked separately by the application
        return null;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Resets Google Consent Mode to default (all denied)
   */
  public reset(): void {
    const defaultConsent: GoogleConsentTypes = {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'denied',
    };

    this.pushToDataLayer(defaultConsent);
    this.updateGtag(defaultConsent);
  }

  /**
   * Checks if Google Consent Mode is enabled and available
   *
   * @returns True if integration is enabled
   */
  public isEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Gets mapping of cookie category to Google consent types
   *
   * @returns Category to Google consent types mapping
   */
  public getCategoryMapping(): Record<string, string[]> {
    return {
      marketing: [
        'ad_storage',
        'ad_user_data',
        'ad_personalization',
      ],
      analytics: ['analytics_storage'],
      functional: ['functionality_storage'],
      social_media: ['personalization_storage'],
      necessary: ['security_storage'],
    };
  }
}

/**
 * Helper function to create Google Consent Mode integration
 *
 * @param enabled Whether to enable integration
 * @param dataLayerName Data layer name (default: 'dataLayer')
 * @returns Google Consent Mode integration instance
 */
export function createGoogleConsentModeIntegration(
  enabled: boolean = true,
  dataLayerName: string = 'dataLayer'
): GoogleConsentModeIntegration {
  return new GoogleConsentModeIntegration({
    enabled,
    dataLayerName,
  });
}
