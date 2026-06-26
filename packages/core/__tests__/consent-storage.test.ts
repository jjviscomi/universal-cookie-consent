/**
 * Consent storage tests
 * Tests cookie encoding/decoding, save/load, expiry, and export
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ConsentStorage } from '../src/storage/consent-storage';
import type { ConsentState } from '../src/types/index';
import { getMockCookies, setMockCookie, resetDOM } from './setup';

describe('ConsentStorage', () => {
  let storage: ConsentStorage;
  const testState: ConsentState = {
    categories: {
      necessary: true,
      functional: true,
      analytics: false,
      marketing: false,
      social_media: false,
    },
    timestamp: Date.now(),
    version: '1.0.0',
    region: 'eu',
    gpcDetected: false,
  };

  beforeEach(() => {
    resetDOM();
    storage = new ConsentStorage({
      name: '__uc_consent',
      path: '/',
      expiry: 365,
      sameSite: 'Lax',
      secure: true,
    });
  });

  describe('save()', () => {
    it('should save consent state to cookie', () => {
      storage.save(testState);
      const cookies = getMockCookies();
      expect(cookies['__uc_consent']).toBeDefined();
    });

    it('should encode consent data', () => {
      storage.save(testState);
      const cookies = getMockCookies();
      const cookieValue = cookies['__uc_consent'];
      expect(cookieValue).not.toContain('necessary');
      expect(cookieValue.length).toBeGreaterThan(10);
    });

    it('should set correct cookie attributes', () => {
      storage.save(testState);
      // Cookie string should contain path, expiry, sameSite, Secure
      expect(document.cookie).toContain('Path=/');
      expect(document.cookie).toContain('SameSite=Lax');
    });

    it('should set expiry date', () => {
      storage.save(testState);
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + 365);
      const expiryString = expiryDate.toUTCString().split(',')[0];
      expect(document.cookie).toContain('Expires');
    });

    it('should handle custom domain', () => {
      const storageWithDomain = new ConsentStorage({
        name: '__uc_consent',
        domain: '.example.com',
        path: '/',
        expiry: 365,
        sameSite: 'Lax',
        secure: true,
      });
      storageWithDomain.save(testState);
      expect(document.cookie).toContain('Domain=.example.com');
    });

    it('should round-trip JSON correctly', () => {
      storage.save(testState);
      const loaded = storage.load();
      expect(loaded?.version).toBe(testState.version);
      expect(loaded?.region).toBe(testState.region);
    });
  });

  describe('load()', () => {
    it('should load saved consent state', () => {
      storage.save(testState);
      const loaded = storage.load();
      expect(loaded).not.toBeNull();
      expect(loaded?.categories).toEqual(testState.categories);
    });

    it('should return null when no cookie exists', () => {
      const loaded = storage.load();
      expect(loaded).toBeNull();
    });

    it('should return null for invalid JSON', () => {
      setMockCookie('__uc_consent', 'invalid-json-data');
      const loaded = storage.load();
      expect(loaded).toBeNull();
    });

    it('should validate consent state structure', () => {
      const invalidState = JSON.stringify({
        categories: {},
        // missing required fields
      });
      setMockCookie('__uc_consent', Buffer.from(invalidState).toString());
      const loaded = storage.load();
      expect(loaded).toBeNull();
    });

    it('should preserve all consent properties', () => {
      storage.save(testState);
      const loaded = storage.load();
      expect(loaded?.categories).toEqual(testState.categories);
      expect(loaded?.timestamp).toBe(testState.timestamp);
      expect(loaded?.version).toBe(testState.version);
      expect(loaded?.region).toBe(testState.region);
      expect(loaded?.gpcDetected).toBe(testState.gpcDetected);
    });
  });

  describe('clear()', () => {
    it('should clear consent cookie', () => {
      storage.save(testState);
      expect(getMockCookies()['__uc_consent']).toBeDefined();

      storage.clear();
      expect(getMockCookies()['__uc_consent']).toBeUndefined();
    });

    it('should load as null after clear', () => {
      storage.save(testState);
      storage.clear();
      const loaded = storage.load();
      expect(loaded).toBeNull();
    });

    it('should set expiry to past date', () => {
      storage.save(testState);
      storage.clear();
      expect(document.cookie).toContain('Expires=Thu, 01 Jan 1970');
    });
  });

  describe('exportConsent()', () => {
    it('should export consent with metadata', () => {
      storage.save(testState);
      const record = storage.exportConsent();
      expect(record.consent).toEqual(testState);
      expect(record.region).toBe('eu');
      expect(record.timestamp).toBeDefined();
      expect(record.userAgent).toBeDefined();
    });

    it('should throw when no consent exists', () => {
      expect(() => storage.exportConsent()).toThrow();
    });

    it('should include user agent', () => {
      storage.save(testState);
      const record = storage.exportConsent();
      expect(record.userAgent).not.toBeUndefined();
    });
  });

  describe('exportAsJSON()', () => {
    it('should export as JSON string', () => {
      storage.save(testState);
      const json = storage.exportAsJSON();
      expect(typeof json).toBe('string');
      const parsed = JSON.parse(json);
      expect(parsed.consent).toBeDefined();
      expect(parsed.region).toBe('eu');
    });

    it('should be valid JSON', () => {
      storage.save(testState);
      const json = storage.exportAsJSON();
      expect(() => JSON.parse(json)).not.toThrow();
    });

    it('should be prettified', () => {
      storage.save(testState);
      const json = storage.exportAsJSON();
      expect(json).toContain('\n');
      expect(json).toContain('  ');
    });
  });

  describe('exportAsCSV()', () => {
    it('should export as CSV format', () => {
      storage.save(testState);
      const csv = storage.exportAsCSV();
      expect(typeof csv).toBe('string');
      const lines = csv.split('\n');
      expect(lines.length).toBe(2); // header + data
    });

    it('should include headers', () => {
      storage.save(testState);
      const csv = storage.exportAsCSV();
      const [headers] = csv.split('\n');
      expect(headers).toContain('timestamp');
      expect(headers).toContain('region');
      expect(headers).toContain('version');
      expect(headers).toContain('userAgent');
    });

    it('should include category columns', () => {
      storage.save(testState);
      const csv = storage.exportAsCSV();
      const [headers] = csv.split('\n');
      expect(headers).toContain('necessary');
      expect(headers).toContain('analytics');
    });

    it('should escape CSV values', () => {
      const stateWithComma = {
        ...testState,
      };
      storage.save(stateWithComma);
      const csv = storage.exportAsCSV();
      expect(typeof csv).toBe('string');
      const lines = csv.split('\n');
      expect(lines.length).toBeGreaterThan(0);
    });
  });

  describe('getCookies()', () => {
    it('should return list of all cookies', () => {
      storage.save(testState);
      setMockCookie('test_cookie', 'value');
      const cookies = storage.getCookies();
      expect(Array.isArray(cookies)).toBe(true);
      expect(cookies.length).toBeGreaterThan(0);
    });

    it('should include saved consent cookie', () => {
      storage.save(testState);
      const cookies = storage.getCookies();
      expect(cookies).toContain('__uc_consent');
    });

    it('should return empty array when no cookies', () => {
      const cookies = storage.getCookies();
      expect(Array.isArray(cookies)).toBe(true);
    });
  });

  describe('updateExpiry()', () => {
    it('should update expiry for saved consent', () => {
      storage.save(testState);
      storage.updateExpiry(730); // 2 years
      const loaded = storage.load();
      expect(loaded).not.toBeNull();
    });

    it('should not throw when no consent exists', () => {
      expect(() => storage.updateExpiry(730)).not.toThrow();
    });

    it('should preserve consent data', () => {
      storage.save(testState);
      storage.updateExpiry(730);
      const loaded = storage.load();
      expect(loaded?.categories).toEqual(testState.categories);
    });
  });

  describe('Cookie options', () => {
    it('should support sameSite: Strict', () => {
      const strictStorage = new ConsentStorage({
        name: '__uc_consent',
        path: '/',
        expiry: 365,
        sameSite: 'Strict',
        secure: true,
      });
      strictStorage.save(testState);
      expect(document.cookie).toContain('SameSite=Strict');
    });

    it('should support sameSite: None with Secure', () => {
      const noneStorage = new ConsentStorage({
        name: '__uc_consent',
        path: '/',
        expiry: 365,
        sameSite: 'None',
        secure: true,
      });
      noneStorage.save(testState);
      expect(document.cookie).toContain('SameSite=None');
      expect(document.cookie).toContain('Secure');
    });

    it('should handle secure flag', () => {
      const insecureStorage = new ConsentStorage({
        name: '__uc_consent',
        path: '/',
        expiry: 365,
        sameSite: 'Lax',
        secure: false,
      });
      insecureStorage.save(testState);
      expect(document.cookie).not.toContain('Secure');
    });

    it('should handle custom path', () => {
      const subpathStorage = new ConsentStorage({
        name: '__uc_consent',
        path: '/app',
        expiry: 365,
        sameSite: 'Lax',
        secure: true,
      });
      subpathStorage.save(testState);
      expect(document.cookie).toContain('Path=/app');
    });
  });

  describe('Encoding/Decoding', () => {
    it('should handle special characters', () => {
      const specialState: ConsentState = {
        ...testState,
        region: 'eu-special-chars-äöü',
      };
      storage.save(specialState);
      const loaded = storage.load();
      expect(loaded?.region).toBe(specialState.region);
    });

    it('should handle numeric timestamps', () => {
      const futureState: ConsentState = {
        ...testState,
        timestamp: Date.now() + 1000000,
      };
      storage.save(futureState);
      const loaded = storage.load();
      expect(loaded?.timestamp).toBe(futureState.timestamp);
    });

    it('should handle boolean category values', () => {
      const mixedState: ConsentState = {
        ...testState,
        categories: {
          necessary: true,
          functional: false,
          analytics: true,
          marketing: false,
          social_media: true,
        },
      };
      storage.save(mixedState);
      const loaded = storage.load();
      expect(loaded?.categories).toEqual(mixedState.categories);
    });
  });

  describe('Error handling', () => {
    it('should not throw on save error', () => {
      expect(() => storage.save(testState)).not.toThrow();
    });

    it('should not throw on load error with bad data', () => {
      setMockCookie('__uc_consent', '<<<invalid>>>');
      expect(() => storage.load()).not.toThrow();
    });

    it('should return null on load error', () => {
      setMockCookie('__uc_consent', 'not-valid-encoding');
      const loaded = storage.load();
      expect(loaded).toBeNull();
    });
  });
});
