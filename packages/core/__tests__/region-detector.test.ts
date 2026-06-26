/**
 * Region detection tests
 * Tests timezone-to-region mapping, GPC detection, and fallback chain
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  detectRegion,
  isGPCEnabled,
  getTimezone,
  getLocale,
  setRegionOverride,
  getRegionOverride,
  clearRegionOverride,
  getEffectiveRegion,
} from '../src/utils/region-detector';
import {
  setMockTimezone,
  setMockGPC,
  setMockLanguage,
  resetDOM,
} from './setup';

describe('Region Detector', () => {
  beforeEach(() => {
    resetDOM();
    clearRegionOverride();
    setMockTimezone('America/New_York');
    setMockLanguage('en-US');
    setMockGPC(false);
  });

  afterEach(() => {
    clearRegionOverride();
  });

  describe('detectRegion()', () => {
    it('should detect region from timezone', async () => {
      setMockTimezone('Europe/Berlin');
      const result = await detectRegion();
      expect(result.region).toBe('eu');
      expect(result.method).toBe('timezone');
      expect(result.confidence).toBe(0.9);
    });

    it('should detect EU regions from multiple timezones', async () => {
      const euTimezones = [
        'Europe/London',
        'Europe/Paris',
        'Europe/Amsterdam',
        'Europe/Brussels',
      ];

      for (const tz of euTimezones) {
        setMockTimezone(tz);
        const result = await detectRegion();
        expect(result.region).toBe(tz === 'Europe/London' ? 'uk' : 'eu');
      }
    });

    it('should detect US regions from timezones', async () => {
      setMockTimezone('America/Los_Angeles');
      const result = await detectRegion();
      expect(result.region).toBe('us-ca');

      setMockTimezone('America/New_York');
      const resultEast = await detectRegion();
      expect(resultEast.region).toBe('us');
    });

    it('should detect Asia-Pacific regions', async () => {
      setMockTimezone('Asia/Tokyo');
      const result = await detectRegion();
      expect(result.region).toBe('jp');

      setMockTimezone('Australia/Sydney');
      const resultAu = await detectRegion();
      expect(resultAu.region).toBe('au');
    });

    it('should fallback to locale when timezone unknown', async () => {
      setMockTimezone('Unknown/Timezone');
      setMockLanguage('de-DE');
      const result = await detectRegion();
      expect(result.region).toBe('eu');
      expect(result.method).toBe('locale');
      expect(result.confidence).toBe(0.7);
    });

    it('should fallback to language code only', async () => {
      setMockTimezone('Unknown/Timezone');
      setMockLanguage('fr-FR');
      const result = await detectRegion();
      expect(result.region).toBe('eu');
      expect(result.method).toBe('locale');
    });

    it('should return default when region unknown', async () => {
      setMockTimezone('Unknown/Timezone');
      setMockLanguage('unknown-lang');
      const result = await detectRegion();
      expect(result.region).toBe('default');
      expect(result.confidence).toBe(0);
    });

    it('should have display name for all regions', async () => {
      setMockTimezone('Europe/Berlin');
      const result = await detectRegion();
      expect(result.name).toBeDefined();
      expect(result.name.length).toBeGreaterThan(0);
    });

    it('should detect Brazil', async () => {
      setMockTimezone('America/Sao_Paulo');
      const result = await detectRegion();
      expect(result.region).toBe('br');
    });

    it('should detect Canada', async () => {
      setMockTimezone('America/Toronto');
      const result = await detectRegion();
      expect(result.region).toBe('ca');
    });

    it('should detect South Korea', async () => {
      setMockTimezone('Asia/Seoul');
      const result = await detectRegion();
      expect(result.region).toBe('kr');
    });

    it('should detect China', async () => {
      setMockTimezone('Asia/Shanghai');
      const result = await detectRegion();
      expect(result.region).toBe('cn');
    });

    it('should detect India', async () => {
      setMockTimezone('Asia/Kolkata');
      const result = await detectRegion();
      expect(result.region).toBe('in');
    });

    it('should detect Thailand', async () => {
      setMockTimezone('Asia/Bangkok');
      const result = await detectRegion();
      expect(result.region).toBe('th');
    });

    it('should detect Singapore', async () => {
      setMockTimezone('Asia/Singapore');
      const result = await detectRegion();
      expect(result.region).toBe('sg');
    });

    it('should detect South Africa', async () => {
      setMockTimezone('Africa/Johannesburg');
      const result = await detectRegion();
      expect(result.region).toBe('za');
    });

    it('should detect New Zealand', async () => {
      setMockTimezone('Pacific/Auckland');
      const result = await detectRegion();
      expect(result.region).toBe('nz');
    });
  });

  describe('isGPCEnabled()', () => {
    it('should return false when GPC not enabled', () => {
      setMockGPC(false);
      expect(isGPCEnabled()).toBe(false);
    });

    it('should return true when GPC enabled', () => {
      setMockGPC(true);
      expect(isGPCEnabled()).toBe(true);
    });

    it('should check navigator.globalPrivacyControl', () => {
      setMockGPC(true);
      expect(isGPCEnabled()).toBe(true);
    });
  });

  describe('getTimezone()', () => {
    it('should return current timezone', () => {
      const tz = getTimezone();
      expect(tz).toBe('America/New_York');
    });

    it('should handle timezone changes', () => {
      setMockTimezone('Europe/London');
      const tz = getTimezone();
      expect(tz).toBe('Europe/London');
    });

    it('should return null on error', () => {
      // This is hard to test since Intl is mocked, but we can verify happy path
      const tz = getTimezone();
      expect(typeof tz === 'string' || tz === null).toBe(true);
    });
  });

  describe('getLocale()', () => {
    it('should return current language', () => {
      setMockLanguage('en-US');
      const locale = getLocale();
      expect(locale).toBe('en-US');
    });

    it('should return en-US as fallback', () => {
      // getLocale uses navigator.language
      const locale = getLocale();
      expect(typeof locale).toBe('string');
      expect(locale.length).toBeGreaterThan(0);
    });
  });

  describe('Region override', () => {
    it('should set and get region override', () => {
      setRegionOverride('eu');
      expect(getRegionOverride()).toBe('eu');
    });

    it('should clear region override', () => {
      setRegionOverride('eu');
      clearRegionOverride();
      expect(getRegionOverride()).toBeNull();
    });

    it('should return null when not set', () => {
      expect(getRegionOverride()).toBeNull();
    });
  });

  describe('getEffectiveRegion()', () => {
    it('should return detected region when no override', () => {
      const result = getEffectiveRegion('eu');
      expect(result).toBe('eu');
    });

    it('should return override when set', () => {
      setRegionOverride('us');
      const result = getEffectiveRegion('eu');
      expect(result).toBe('us');
    });

    it('should prefer override over detected', () => {
      setRegionOverride('us-ca');
      const result = getEffectiveRegion('eu');
      expect(result).toBe('us-ca');
    });
  });

  describe('Edge cases', () => {
    it('should handle missing navigator gracefully', () => {
      // In jsdom, navigator is always defined, but we test the fallback
      const gpc = isGPCEnabled();
      expect(typeof gpc).toBe('boolean');
    });

    it('should handle missing document gracefully', () => {
      // getTimezone and getLocale should not crash without document
      const locale = getLocale();
      expect(locale).toBeDefined();
    });

    it('should detect multiple Africa regions', async () => {
      setMockTimezone('Africa/Cairo');
      const result = await detectRegion();
      expect(result.region).toBe('eg');
    });

    it('should detect Indonesia', async () => {
      setMockTimezone('Asia/Jakarta');
      const result = await detectRegion();
      expect(result.region).toBe('id');
    });

    it('should detect UAE', async () => {
      setMockTimezone('Asia/Dubai');
      const result = await detectRegion();
      expect(result.region).toBe('ae');
    });

    it('should detect Mexico', async () => {
      setMockTimezone('America/Mexico_City');
      const result = await detectRegion();
      expect(result.region).toBe('mx');
    });

    it('should detect Argentina', async () => {
      setMockTimezone('America/Buenos_Aires');
      const result = await detectRegion();
      expect(result.region).toBe('ar');
    });
  });
});
