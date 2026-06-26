/**
 * Region configs tests
 * Tests all region configurations and their properties
 */

import { describe, it, expect } from 'vitest';
import {
  getRegionConfig,
  getAllRegionConfigs,
  REGION_CONFIGS,
  EU_CONFIG,
  UK_CONFIG,
  US_CA_CONFIG,
  US_CONFIG,
  CA_CONFIG,
  BR_CONFIG,
  MX_CONFIG,
  JP_CONFIG,
  KR_CONFIG,
  CN_CONFIG,
  IN_CONFIG,
  TH_CONFIG,
  SG_CONFIG,
  ID_CONFIG,
  AE_CONFIG,
  AU_CONFIG,
  NZ_CONFIG,
  ZA_CONFIG,
  DEFAULT_CONFIG,
} from '../src/utils/region-configs';

describe('Region Configs', () => {
  describe('getRegionConfig()', () => {
    it('should return EU config', () => {
      const config = getRegionConfig('eu');
      expect(config.region).toBe('eu');
      expect(config.name).toBe('European Union');
    });

    it('should return US-CA config', () => {
      const config = getRegionConfig('us-ca');
      expect(config.region).toBe('us-ca');
      expect(config.consentModel).toBe('opt-out');
    });

    it('should return default config for unknown region', () => {
      const config = getRegionConfig('unknown-region');
      expect(config.region).toBe('default');
    });

    it('should return same config as direct constant', () => {
      expect(getRegionConfig('eu')).toEqual(EU_CONFIG);
      expect(getRegionConfig('uk')).toEqual(UK_CONFIG);
    });
  });

  describe('getAllRegionConfigs()', () => {
    it('should return all region configs', () => {
      const allConfigs = getAllRegionConfigs();
      expect(Object.keys(allConfigs).length).toBeGreaterThan(15);
    });

    it('should include all major regions', () => {
      const allConfigs = getAllRegionConfigs();
      expect(allConfigs.eu).toBeDefined();
      expect(allConfigs.uk).toBeDefined();
      expect(allConfigs['us-ca']).toBeDefined();
      expect(allConfigs.us).toBeDefined();
      expect(allConfigs.ca).toBeDefined();
      expect(allConfigs.br).toBeDefined();
    });

    it('should return copy, not reference', () => {
      const configs1 = getAllRegionConfigs();
      const configs2 = getAllRegionConfigs();
      expect(configs1).not.toBe(configs2);
    });
  });

  describe('REGION_CONFIGS', () => {
    it('should contain all expected region keys', () => {
      const regions = [
        'eu',
        'uk',
        'us-ca',
        'us',
        'ca',
        'br',
        'mx',
        'jp',
        'kr',
        'cn',
        'in',
        'th',
        'sg',
        'id',
        'ae',
        'au',
        'nz',
        'za',
        'default',
      ];

      for (const region of regions) {
        expect(REGION_CONFIGS[region]).toBeDefined();
      }
    });
  });

  describe('Config structure validation', () => {
    it('should have required properties in all configs', () => {
      for (const [regionKey, config] of Object.entries(REGION_CONFIGS)) {
        expect(config.region).toBe(regionKey);
        expect(config.name).toBeDefined();
        expect(config.consentModel).toMatch(/^(opt-in|opt-out)$/);
        expect(Array.isArray(config.categories)).toBe(true);
        expect(typeof config.showBanner).toBe('boolean');
        expect(typeof config.defaultConsent).toBe('object');
      }
    });

    it('should have valid consent models', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        expect(['opt-in', 'opt-out']).toContain(config.consentModel);
      }
    });

    it('should have categories with required properties', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        for (const category of config.categories) {
          expect(category.id).toBeDefined();
          expect(category.label).toBeDefined();
          expect(category.description).toBeDefined();
          expect(typeof category.required).toBe('boolean');
          expect(typeof category.enabled).toBe('boolean');
          expect(Array.isArray(category.cookies)).toBe(true);
        }
      }
    });

    it('should have valid default consent states', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        for (const [categoryId, consent] of Object.entries(config.defaultConsent)) {
          expect(typeof consent).toBe('boolean');
          // Verify category exists
          const categoryExists = config.categories.some((c) => c.id === categoryId);
          expect(categoryExists).toBe(true);
        }
      }
    });
  });

  describe('Opt-in vs Opt-out models', () => {
    it('EU should use opt-in', () => {
      expect(EU_CONFIG.consentModel).toBe('opt-in');
      expect(EU_CONFIG.showBanner).toBe(true);
    });

    it('UK should use opt-in', () => {
      expect(UK_CONFIG.consentModel).toBe('opt-in');
      expect(UK_CONFIG.showBanner).toBe(true);
    });

    it('US-CA should use opt-out', () => {
      expect(US_CA_CONFIG.consentModel).toBe('opt-out');
      expect(US_CA_CONFIG.showBanner).toBe(true);
    });

    it('US should use opt-out with no banner', () => {
      expect(US_CONFIG.consentModel).toBe('opt-out');
      expect(US_CONFIG.showBanner).toBe(false);
    });

    it('Canada should use opt-in', () => {
      expect(CA_CONFIG.consentModel).toBe('opt-in');
      expect(CA_CONFIG.showBanner).toBe(true);
    });

    it('Brazil should use opt-in', () => {
      expect(BR_CONFIG.consentModel).toBe('opt-in');
      expect(BR_CONFIG.showBanner).toBe(true);
    });

    it('Japan should use opt-in', () => {
      expect(JP_CONFIG.consentModel).toBe('opt-in');
      expect(JP_CONFIG.showBanner).toBe(true);
    });

    it('China should use opt-in (strict)', () => {
      expect(CN_CONFIG.consentModel).toBe('opt-in');
      expect(CN_CONFIG.showBanner).toBe(true);
    });
  });

  describe('Default consent states', () => {
    it('opt-in regions should default to false for non-required', () => {
      const optInRegions = [EU_CONFIG, UK_CONFIG, CA_CONFIG, BR_CONFIG, JP_CONFIG];
      for (const config of optInRegions) {
        expect(config.defaultConsent.necessary).toBe(true);
        expect(config.defaultConsent.functional).toBe(false);
        expect(config.defaultConsent.analytics).toBe(false);
      }
    });

    it('opt-out regions should default to true', () => {
      const optOutRegions = [US_CA_CONFIG, US_CONFIG];
      for (const config of optOutRegions) {
        expect(config.defaultConsent.necessary).toBe(true);
        expect(config.defaultConsent.functional).toBe(true);
        expect(config.defaultConsent.analytics).toBe(true);
        expect(config.defaultConsent.marketing).toBe(true);
      }
    });
  });

  describe('Category coverage', () => {
    it('necessary should be required in all configs', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        const necessary = config.categories.find((c) => c.id === 'necessary');
        expect(necessary).toBeDefined();
        expect(necessary?.required).toBe(true);
        expect(necessary?.enabled).toBe(true);
      }
    });

    it('functional should exist in all configs', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        const functional = config.categories.find((c) => c.id === 'functional');
        expect(functional).toBeDefined();
        expect(functional?.required).toBe(false);
      }
    });

    it('analytics should exist in all configs', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        const analytics = config.categories.find((c) => c.id === 'analytics');
        expect(analytics).toBeDefined();
      }
    });

    it('marketing should exist in most configs', () => {
      const withMarketing = [
        EU_CONFIG,
        UK_CONFIG,
        US_CA_CONFIG,
        US_CONFIG,
        CA_CONFIG,
        BR_CONFIG,
      ];
      for (const config of withMarketing) {
        const marketing = config.categories.find((c) => c.id === 'marketing');
        expect(marketing).toBeDefined();
      }
    });

    it('China should not have social_media', () => {
      const socialMedia = CN_CONFIG.categories.find((c) => c.id === 'social_media');
      expect(socialMedia).toBeUndefined();
    });
  });

  describe('Specific regions', () => {
    it('EU config should be valid GDPR', () => {
      expect(EU_CONFIG.region).toBe('eu');
      expect(EU_CONFIG.consentModel).toBe('opt-in');
      expect(EU_CONFIG.showBanner).toBe(true);
      expect(EU_CONFIG.categories.length).toBeGreaterThan(0);
    });

    it('US-CA config should reflect CCPA/CPRA', () => {
      expect(US_CA_CONFIG.region).toBe('us-ca');
      expect(US_CA_CONFIG.consentModel).toBe('opt-out');
      expect(US_CA_CONFIG.showBanner).toBe(true);
      expect(US_CA_CONFIG.defaultConsent.marketing).toBe(true);
    });

    it('Default config should be fallback', () => {
      expect(DEFAULT_CONFIG.region).toBe('default');
      expect(DEFAULT_CONFIG.name).toBe('Rest of World');
      expect(DEFAULT_CONFIG.consentModel).toBe('opt-out');
      expect(DEFAULT_CONFIG.showBanner).toBe(false);
    });

    it('China should be strict (PIPL)', () => {
      expect(CN_CONFIG.consentModel).toBe('opt-in');
      expect(CN_CONFIG.categories.length).toBeLessThan(6);
    });

    it('Brazil should support LGPD', () => {
      expect(BR_CONFIG.consentModel).toBe('opt-in');
      expect(BR_CONFIG.showBanner).toBe(true);
    });

    it('South Africa should support POPIA', () => {
      expect(ZA_CONFIG.consentModel).toBe('opt-in');
      expect(ZA_CONFIG.showBanner).toBe(true);
    });
  });

  describe('Regional names', () => {
    it('should have human-readable names', () => {
      expect(EU_CONFIG.name).toBe('European Union');
      expect(UK_CONFIG.name).toBe('United Kingdom');
      expect(US_CA_CONFIG.name).toBe('California');
      expect(US_CONFIG.name).toBe('United States');
      expect(JP_CONFIG.name).toBe('Japan');
    });

    it('all regions should have names', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        expect(config.name).toBeDefined();
        expect(config.name.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Cookie specifications', () => {
    it('necessary cookies should be defined', () => {
      const necessary = EU_CONFIG.categories.find((c) => c.id === 'necessary');
      expect(necessary?.cookies.length).toBeGreaterThan(0);
      expect(necessary?.cookies.some((c) => c.name.includes('session'))).toBe(true);
    });

    it('cookies should have names and optional descriptions', () => {
      for (const config of Object.values(REGION_CONFIGS)) {
        for (const category of config.categories) {
          for (const cookie of category.cookies) {
            expect(cookie.name).toBeDefined();
            expect(cookie.name.length).toBeGreaterThan(0);
          }
        }
      }
    });
  });
});
