/**
 * Type validation tests
 * Compile-time type checking to ensure exports match expectations
 */

import { describe, it } from 'vitest';
import type {
  ConsentConfig,
  ConsentState,
  ConsentEvent,
  Theme,
  RegionConfig,
  CookieCategory,
  CookieEntry,
  ValidationResult,
  ComplianceReport,
  RegionInfo,
  TCFIntegration,
  GoogleConsentModeConfig,
  TranslationKey,
  Translations,
} from '../src/types/index';

describe('Type Exports', () => {
  it('ConsentConfig should have required properties', () => {
    const config: ConsentConfig = {
      position: 'bottom',
      theme: {
        primaryColor: '#000',
        backgroundColor: '#fff',
        textColor: '#000',
        borderColor: '#ccc',
        buttonColor: '#00f',
        buttonTextColor: '#fff',
        secondaryButtonColor: '#eee',
        secondaryButtonTextColor: '#000',
        borderRadius: '4px',
        fontFamily: 'sans-serif',
        fontSize: '14px',
        darkMode: false,
      },
      language: 'en',
      autoDetectRegion: true,
      consentExpiry: 365,
      cookieName: '__consent',
      cookiePath: '/',
      cookieSameSite: 'Lax',
      cookieSecure: true,
      showPoweredBy: true,
      a11y: {
        keyboardNav: true,
        announcements: true,
        focusManagement: true,
      },
      googleConsentMode: {
        enabled: false,
        dataLayerName: 'dataLayer',
      },
      tcf: {
        enabled: false,
      },
      rtl: false,
      animations: true,
    };
    expect(config.position).toBe('bottom');
  });

  it('ConsentState should have required properties', () => {
    const state: ConsentState = {
      categories: {
        necessary: true,
        analytics: false,
      },
      timestamp: Date.now(),
      version: '1.0.0',
      region: 'eu',
      gpcDetected: false,
    };
    expect(state.categories).toBeDefined();
    expect(state.timestamp).toBeDefined();
  });

  it('Theme should have all color properties', () => {
    const theme: Theme = {
      primaryColor: '#1f2937',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      borderColor: '#e5e7eb',
      buttonColor: '#2563eb',
      buttonTextColor: '#ffffff',
      secondaryButtonColor: '#e5e7eb',
      secondaryButtonTextColor: '#1f2937',
      borderRadius: '0.5rem',
      fontFamily: 'Arial',
      fontSize: '14px',
      darkMode: false,
    };
    expect(theme.primaryColor).toBeDefined();
  });

  it('CookieCategory should require id, label, and description', () => {
    const category: CookieCategory = {
      id: 'analytics',
      label: 'Analytics',
      description: 'Analytics cookies',
      required: false,
      enabled: false,
      cookies: [],
    };
    expect(category.id).toBe('analytics');
  });

  it('RegionConfig should define region-specific settings', () => {
    const config: RegionConfig = {
      region: 'eu',
      name: 'European Union',
      consentModel: 'opt-in',
      categories: [],
      showBanner: true,
      defaultConsent: {
        necessary: true,
      },
    };
    expect(config.consentModel).toBe('opt-in');
  });

  it('ValidationResult should define validation status', () => {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: [],
    };
    expect(result.valid).toBe(true);
  });

  it('ComplianceReport should define compliance status', () => {
    const report: ComplianceReport = {
      compliant: true,
      region: 'eu',
      requiredAccepted: true,
      notExpired: true,
      versionMatch: true,
      validTimestamp: true,
      details: [],
    };
    expect(report.compliant).toBe(true);
  });

  it('ConsentEvent should define event structure', () => {
    const event: ConsentEvent = {
      type: 'accepted',
      categories: { necessary: true },
      timestamp: Date.now(),
    };
    expect(event.type).toBe('accepted');
  });

  it('RegionInfo should define region detection result', () => {
    const info: RegionInfo = {
      region: 'eu',
      name: 'European Union',
      confidence: 0.9,
      method: 'timezone',
    };
    expect(info.confidence).toBe(0.9);
  });

  it('TranslationKey should allow valid keys', () => {
    const key: TranslationKey = 'acceptAll';
    expect(key).toBe('acceptAll');
  });

  it('Translations should have all required keys', () => {
    const translations: Translations = {
      title: 'Cookie Consent',
      description: 'We use cookies',
      acceptAll: 'Accept All',
      rejectAll: 'Reject All',
      savePreferences: 'Save',
      managePreferences: 'Manage',
      necessary: 'Necessary',
      functional: 'Functional',
      analytics: 'Analytics',
      marketing: 'Marketing',
      social_media: 'Social Media',
      necessary_description: 'Required cookies',
      functional_description: 'Functional cookies',
      analytics_description: 'Analytics cookies',
      marketing_description: 'Marketing cookies',
      social_media_description: 'Social media cookies',
      privacyPolicy: 'Privacy Policy',
      poweredBy: 'Powered by',
      cookiePreferences: 'Cookie Preferences',
      readMore: 'Read More',
      close: 'Close',
      allowAll: 'Allow All',
      denyAll: 'Deny All',
      customise: 'Customise',
    };
    expect(translations.title).toBeDefined();
  });
});
