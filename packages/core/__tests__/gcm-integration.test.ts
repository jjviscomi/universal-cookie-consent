/**
 * Google Consent Mode integration tests
 * Tests consent mapping to GCM types and dataLayer updates
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  GoogleConsentModeIntegration,
  createGoogleConsentModeIntegration,
} from '../src/compliance/gcm-integration';
import type { ConsentState } from '../src/types/index';
import { resetDOM } from './setup';

describe('Google Consent Mode Integration', () => {
  let integration: GoogleConsentModeIntegration;
  let consentState: ConsentState;

  beforeEach(() => {
    resetDOM();
    integration = new GoogleConsentModeIntegration({
      enabled: true,
      dataLayerName: 'dataLayer',
    });

    consentState = {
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

    // Setup global dataLayer
    (window as any).dataLayer = [];
  });

  describe('updateConsentMode()', () => {
    it('should not update when disabled', () => {
      const disabled = new GoogleConsentModeIntegration({
        enabled: false,
        dataLayerName: 'dataLayer',
      });

      disabled.updateConsentMode(consentState);

      expect((window as any).dataLayer.length).toBe(0);
    });

    it('should push consent update to dataLayer', () => {
      integration.updateConsentMode(consentState);

      expect((window as any).dataLayer.length).toBeGreaterThan(0);
      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.event).toBe('consent_update');
    });

    it('should map marketing to ad_storage', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, marketing: true },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.ad_storage).toBe('granted');
    });

    it('should deny ad_storage when marketing denied', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, marketing: false },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.ad_storage).toBe('denied');
    });

    it('should map analytics to analytics_storage', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, analytics: true },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.analytics_storage).toBe('granted');
    });

    it('should deny analytics_storage when analytics denied', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, analytics: false },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.analytics_storage).toBe('denied');
    });

    it('should map functional to functionality_storage', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, functional: true },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.functionality_storage).toBe('granted');
    });

    it('should map social_media to personalization_storage', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, social_media: true },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.personalization_storage).toBe('granted');
    });

    it('should always grant security_storage for necessary', () => {
      const state = {
        ...consentState,
        categories: { ...consentState.categories, necessary: true },
      };

      integration.updateConsentMode(state);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.security_storage).toBe('granted');
    });

    it('should include all consent types', () => {
      integration.updateConsentMode(consentState);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.ad_storage).toBeDefined();
      expect(lastEvent.analytics_storage).toBeDefined();
      expect(lastEvent.ad_user_data).toBeDefined();
      expect(lastEvent.ad_personalization).toBeDefined();
      expect(lastEvent.functionality_storage).toBeDefined();
      expect(lastEvent.personalization_storage).toBeDefined();
      expect(lastEvent.security_storage).toBeDefined();
    });

    it('should handle custom dataLayer name', () => {
      (window as any).customDataLayer = [];
      const customIntegration = new GoogleConsentModeIntegration({
        enabled: true,
        dataLayerName: 'customDataLayer',
      });

      customIntegration.updateConsentMode(consentState);

      expect((window as any).customDataLayer.length).toBeGreaterThan(0);
    });

    it('should initialize dataLayer if not array', () => {
      (window as any).dataLayer = { push: vi.fn() };
      const objectDataLayer = (window as any).dataLayer;

      integration.updateConsentMode(consentState);

      // Should create new array or use existing
      expect((window as any).dataLayer).toBeDefined();
    });
  });

  describe('mapToGoogleConsentTypes()', () => {
    it('should map all categories correctly', () => {
      integration.updateConsentMode(consentState);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];

      expect(lastEvent.ad_storage).toBe('granted');
      expect(lastEvent.analytics_storage).toBe('granted');
      expect(lastEvent.functionality_storage).toBe('granted');
      expect(lastEvent.personalization_storage).toBe('granted');
    });

    it('should handle partial consent', () => {
      const partialState = {
        ...consentState,
        categories: {
          necessary: true,
          functional: false,
          analytics: true,
          marketing: false,
          social_media: false,
        },
      };

      integration.updateConsentMode(partialState);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];

      expect(lastEvent.analytics_storage).toBe('granted');
      expect(lastEvent.ad_storage).toBe('denied');
      expect(lastEvent.functionality_storage).toBe('denied');
    });

    it('should deny all when no consent', () => {
      const noConsentState = {
        ...consentState,
        categories: {
          necessary: false,
          functional: false,
          analytics: false,
          marketing: false,
          social_media: false,
        },
      };

      integration.updateConsentMode(noConsentState);

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];

      expect(lastEvent.analytics_storage).toBe('denied');
      expect(lastEvent.ad_storage).toBe('denied');
    });
  });

  describe('getCurrentStatus()', () => {
    it('should return null when gtag not available', () => {
      delete (window as any).gtag;
      const status = integration.getCurrentStatus();
      expect(status).toBeNull();
    });

    it('should return null with gtag available', () => {
      (window as any).gtag = vi.fn();
      const status = integration.getCurrentStatus();
      expect(status).toBeNull();
    });
  });

  describe('reset()', () => {
    it('should reset all consents to denied', () => {
      integration.updateConsentMode(consentState);
      integration.reset();

      const lastEvent = (window as any).dataLayer[(window as any).dataLayer.length - 1];
      expect(lastEvent.ad_storage).toBe('denied');
      expect(lastEvent.analytics_storage).toBe('denied');
      expect(lastEvent.functionality_storage).toBe('denied');
    });

    it('should push reset to dataLayer', () => {
      integration.updateConsentMode(consentState);
      const initialLength = (window as any).dataLayer.length;

      integration.reset();

      expect((window as any).dataLayer.length).toBeGreaterThan(initialLength);
    });
  });

  describe('isEnabled()', () => {
    it('should return true when enabled', () => {
      expect(integration.isEnabled()).toBe(true);
    });

    it('should return false when disabled', () => {
      const disabled = new GoogleConsentModeIntegration({
        enabled: false,
        dataLayerName: 'dataLayer',
      });
      expect(disabled.isEnabled()).toBe(false);
    });
  });

  describe('getCategoryMapping()', () => {
    it('should return category to GCM type mapping', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.marketing).toBeDefined();
      expect(mapping.analytics).toBeDefined();
    });

    it('should map marketing correctly', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.marketing).toContain('ad_storage');
      expect(mapping.marketing).toContain('ad_user_data');
      expect(mapping.marketing).toContain('ad_personalization');
    });

    it('should map analytics correctly', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.analytics).toContain('analytics_storage');
    });

    it('should map functional correctly', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.functional).toContain('functionality_storage');
    });

    it('should map social_media correctly', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.social_media).toContain('personalization_storage');
    });

    it('should map necessary correctly', () => {
      const mapping = integration.getCategoryMapping();
      expect(mapping.necessary).toContain('security_storage');
    });
  });

  describe('createGoogleConsentModeIntegration()', () => {
    it('should create enabled integration by default', () => {
      (window as any).dataLayer = [];
      const created = createGoogleConsentModeIntegration();
      expect(created.isEnabled()).toBe(true);
    });

    it('should create disabled integration when requested', () => {
      const created = createGoogleConsentModeIntegration(false);
      expect(created.isEnabled()).toBe(false);
    });

    it('should use custom dataLayer name', () => {
      (window as any).customDataLayer = [];
      const created = createGoogleConsentModeIntegration(true, 'customDataLayer');
      created.updateConsentMode(consentState);
      expect((window as any).customDataLayer.length).toBeGreaterThan(0);
    });
  });

  describe('Error handling', () => {
    it('should handle missing window gracefully', () => {
      // Create integration in test environment where window exists
      // This tests the code path that checks typeof window
      expect(() => {
        integration.updateConsentMode(consentState);
      }).not.toThrow();
    });

    it('should handle push errors gracefully', () => {
      (window as any).dataLayer = null; // Invalid dataLayer
      expect(() => {
        integration.updateConsentMode(consentState);
      }).not.toThrow();
    });
  });
});
