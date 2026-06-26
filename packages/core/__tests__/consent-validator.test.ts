/**
 * Consent validator tests
 * Tests validation, compliance status, and category checks
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ConsentValidator } from '../src/compliance/consent-validator';
import { getRegionConfig } from '../src/utils/region-configs';
import type { ConsentState } from '../src/types/index';

describe('ConsentValidator', () => {
  let validState: ConsentState;
  let regionConfig: any;

  beforeEach(() => {
    validState = {
      categories: {
        necessary: true,
        functional: false,
        analytics: false,
        marketing: false,
        social_media: false,
      },
      timestamp: Date.now(),
      version: '1.0.0',
      region: 'eu',
      gpcDetected: false,
    };
    regionConfig = getRegionConfig('eu');
  });

  describe('validateConsent()', () => {
    it('should validate correct consent state', () => {
      const result = ConsentValidator.validateConsent(validState, regionConfig);
      expect(result.valid).toBe(true);
      expect(result.errors.length).toBe(0);
    });

    it('should accept when all required categories are present', () => {
      const result = ConsentValidator.validateConsent(validState, regionConfig);
      expect(result.valid).toBe(true);
    });

    it('should reject when required category missing', () => {
      const invalid = { ...validState };
      delete invalid.categories.necessary;
      const result = ConsentValidator.validateConsent(invalid, regionConfig);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should reject when required category is false', () => {
      const invalid = {
        ...validState,
        categories: { ...validState.categories, necessary: false },
      };
      const result = ConsentValidator.validateConsent(invalid, regionConfig);
      expect(result.valid).toBe(false);
    });

    it('should warn when consent is expired', () => {
      const expiredState = {
        ...validState,
        timestamp: Date.now() - 400 * 24 * 60 * 60 * 1000, // 400 days ago
      };
      const result = ConsentValidator.validateConsent(expiredState, regionConfig, 365);
      expect(result.valid).toBe(true);
      expect(result.warnings.length).toBeGreaterThan(0);
      expect(result.warnings[0]).toContain('expired');
    });

    it('should reject future timestamp', () => {
      const futureState = {
        ...validState,
        timestamp: Date.now() + 1000000,
      };
      const result = ConsentValidator.validateConsent(futureState, regionConfig);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes('future'))).toBe(true);
    });

    it('should reject negative timestamp', () => {
      const negativeState = {
        ...validState,
        timestamp: -1000,
      };
      const result = ConsentValidator.validateConsent(negativeState, regionConfig);
      expect(result.valid).toBe(false);
    });

    it('should warn when region mismatch', () => {
      const mismatchState = {
        ...validState,
        region: 'us',
      };
      const result = ConsentValidator.validateConsent(mismatchState, regionConfig);
      expect(result.warnings.some((w) => w.includes('region'))).toBe(true);
    });

    it('should warn about unknown categories', () => {
      const unknownState = {
        ...validState,
        categories: {
          ...validState.categories,
          unknown_category: true,
        },
      };
      const result = ConsentValidator.validateConsent(unknownState, regionConfig);
      expect(result.warnings.some((w) => w.includes('unknown'))).toBe(true);
    });

    it('should validate with custom expiry period', () => {
      const result = ConsentValidator.validateConsent(validState, regionConfig, 30);
      expect(result.valid).toBe(true);
    });
  });

  describe('getComplianceStatus()', () => {
    it('should return compliant status for valid consent', () => {
      const status = ConsentValidator.getComplianceStatus(validState, regionConfig);
      expect(status.compliant).toBe(true);
      expect(status.requiredAccepted).toBe(true);
      expect(status.notExpired).toBe(true);
      expect(status.validTimestamp).toBe(true);
    });

    it('should mark non-compliant for missing required', () => {
      const invalid = { ...validState, categories: { necessary: false } };
      const status = ConsentValidator.getComplianceStatus(invalid, regionConfig);
      expect(status.compliant).toBe(false);
      expect(status.requiredAccepted).toBe(false);
    });

    it('should mark non-compliant for expired', () => {
      const expired = {
        ...validState,
        timestamp: Date.now() - 400 * 24 * 60 * 60 * 1000,
      };
      const status = ConsentValidator.getComplianceStatus(expired, regionConfig, 365);
      expect(status.compliant).toBe(false);
      expect(status.notExpired).toBe(false);
    });

    it('should mark non-compliant for invalid timestamp', () => {
      const future = { ...validState, timestamp: Date.now() + 1000000 };
      const status = ConsentValidator.getComplianceStatus(future, regionConfig);
      expect(status.compliant).toBe(false);
      expect(status.validTimestamp).toBe(false);
    });

    it('should include details for compliance failures', () => {
      const invalid = { ...validState, categories: { necessary: false } };
      const status = ConsentValidator.getComplianceStatus(invalid, regionConfig);
      expect(status.details.length).toBeGreaterThan(0);
    });

    it('should set version match to true', () => {
      const status = ConsentValidator.getComplianceStatus(validState, regionConfig);
      expect(status.versionMatch).toBe(true);
    });
  });

  describe('Category permission checks', () => {
    it('canUseAnalytics should return true when analytics allowed', () => {
      const state = {
        ...validState,
        categories: { ...validState.categories, analytics: true },
      };
      expect(ConsentValidator.canUseAnalytics(state)).toBe(true);
    });

    it('canUseAnalytics should return false when analytics denied', () => {
      expect(ConsentValidator.canUseAnalytics(validState)).toBe(false);
    });

    it('canUseMarketing should return true when marketing allowed', () => {
      const state = {
        ...validState,
        categories: { ...validState.categories, marketing: true },
      };
      expect(ConsentValidator.canUseMarketing(state)).toBe(true);
    });

    it('canUseMarketing should return false when marketing denied', () => {
      expect(ConsentValidator.canUseMarketing(validState)).toBe(false);
    });

    it('canUseSocialMedia should return true when social_media allowed', () => {
      const state = {
        ...validState,
        categories: { ...validState.categories, social_media: true },
      };
      expect(ConsentValidator.canUseSocialMedia(state)).toBe(true);
    });

    it('canUseSocialMedia should return false when social_media denied', () => {
      expect(ConsentValidator.canUseSocialMedia(validState)).toBe(false);
    });

    it('canUseFunctional should return true when functional allowed', () => {
      const state = {
        ...validState,
        categories: { ...validState.categories, functional: true },
      };
      expect(ConsentValidator.canUseFunctional(state)).toBe(true);
    });

    it('canUseFunctional should return false when functional denied', () => {
      expect(ConsentValidator.canUseFunctional(validState)).toBe(false);
    });

    it('canUseNecessary should always return true', () => {
      expect(ConsentValidator.canUseNecessary()).toBe(true);
    });
  });

  describe('isCategoryAllowed()', () => {
    it('should return true for allowed category', () => {
      const state = {
        ...validState,
        categories: { ...validState.categories, analytics: true },
      };
      expect(ConsentValidator.isCategoryAllowed(state, 'analytics')).toBe(true);
    });

    it('should return false for denied category', () => {
      expect(ConsentValidator.isCategoryAllowed(validState, 'analytics')).toBe(false);
    });

    it('should return true for necessary even if false', () => {
      expect(ConsentValidator.isCategoryAllowed(validState, 'necessary')).toBe(true);
    });

    it('should return false for non-existent category', () => {
      expect(ConsentValidator.isCategoryAllowed(validState, 'unknown')).toBe(false);
    });
  });

  describe('getAllowedCategories()', () => {
    it('should return list of allowed categories', () => {
      const state = {
        ...validState,
        categories: {
          necessary: true,
          functional: true,
          analytics: false,
          marketing: false,
          social_media: false,
        },
      };
      const allowed = ConsentValidator.getAllowedCategories(state);
      expect(allowed).toContain('necessary');
      expect(allowed).toContain('functional');
      expect(allowed).not.toContain('analytics');
    });

    it('should return empty array when none allowed', () => {
      const state = {
        categories: {
          necessary: false,
          functional: false,
          analytics: false,
        },
        timestamp: Date.now(),
        version: '1.0.0',
        region: 'eu',
        gpcDetected: false,
      };
      const allowed = ConsentValidator.getAllowedCategories(state);
      expect(allowed.length).toBe(0);
    });

    it('should return all when all allowed', () => {
      const state = {
        categories: {
          necessary: true,
          functional: true,
          analytics: true,
          marketing: true,
          social_media: true,
        },
        timestamp: Date.now(),
        version: '1.0.0',
        region: 'eu',
        gpcDetected: false,
      };
      const allowed = ConsentValidator.getAllowedCategories(state);
      expect(allowed.length).toBe(5);
    });
  });

  describe('getRejectedCategories()', () => {
    it('should return list of rejected categories', () => {
      const rejected = ConsentValidator.getRejectedCategories(validState);
      expect(rejected).toContain('analytics');
      expect(rejected).toContain('marketing');
      expect(rejected).not.toContain('necessary');
    });

    it('should return empty when all accepted', () => {
      const state = {
        categories: {
          necessary: true,
          functional: true,
          analytics: true,
          marketing: true,
          social_media: true,
        },
        timestamp: Date.now(),
        version: '1.0.0',
        region: 'eu',
        gpcDetected: false,
      };
      const rejected = ConsentValidator.getRejectedCategories(state);
      expect(rejected.length).toBe(0);
    });
  });

  describe('isFresh()', () => {
    it('should return true for recent consent', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 10 * 24 * 60 * 60 * 1000, // 10 days ago
      };
      expect(ConsentValidator.isFresh(state, 30)).toBe(true);
    });

    it('should return false for old consent', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 50 * 24 * 60 * 60 * 1000, // 50 days ago
      };
      expect(ConsentValidator.isFresh(state, 30)).toBe(false);
    });

    it('should use 30 days as default', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 40 * 24 * 60 * 60 * 1000,
      };
      expect(ConsentValidator.isFresh(state)).toBe(false);
    });

    it('should handle boundary cases', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 30 * 24 * 60 * 60 * 1000,
      };
      expect(ConsentValidator.isFresh(state, 30)).toBe(true);
    });
  });

  describe('getDaysUntilExpiry()', () => {
    it('should return days remaining', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 100 * 24 * 60 * 60 * 1000,
      };
      const days = ConsentValidator.getDaysUntilExpiry(state, 365);
      expect(days).toBeGreaterThan(200);
      expect(days).toBeLessThan(300);
    });

    it('should return 0 for expired consent', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 400 * 24 * 60 * 60 * 1000,
      };
      const days = ConsentValidator.getDaysUntilExpiry(state, 365);
      expect(days).toBe(0);
    });

    it('should return positive for fresh consent', () => {
      const state = {
        ...validState,
        timestamp: Date.now() - 10 * 24 * 60 * 60 * 1000,
      };
      const days = ConsentValidator.getDaysUntilExpiry(state, 365);
      expect(days).toBeGreaterThan(350);
      expect(days).toBeLessThanOrEqual(365);
    });
  });

  describe('Static method usage', () => {
    it('should allow using without instantiation', () => {
      expect(ConsentValidator.validateConsent).toBeDefined();
      expect(ConsentValidator.canUseAnalytics).toBeDefined();
      expect(ConsentValidator.isCategoryAllowed).toBeDefined();
    });

    it('should be composable', () => {
      const validation = ConsentValidator.validateConsent(validState, regionConfig);
      const compliance = ConsentValidator.getComplianceStatus(
        validState,
        regionConfig
      );
      const allowed = ConsentValidator.getAllowedCategories(validState);

      expect(validation.valid).toBe(true);
      expect(compliance.compliant).toBe(true);
      expect(allowed.length).toBeGreaterThan(0);
    });
  });
});
