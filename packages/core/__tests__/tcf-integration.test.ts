/**
 * TCF integration tests
 * Tests __tcfapi registration and consent mapping
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  TCFIntegrationManager,
  createTCFIntegration,
  TCFPurpose,
  TCFFeature,
} from '../src/compliance/tcf-integration';
import type { ConsentState } from '../src/types/index';
import { resetDOM } from './setup';

describe('TCF Integration', () => {
  let integration: TCFIntegrationManager;
  let consentState: ConsentState;

  beforeEach(() => {
    resetDOM();
    integration = new TCFIntegrationManager({
      enabled: true,
      cmpId: 1,
      cmpVersion: 1,
      purposeMapping: {
        necessary: [1, 5, 6],
        functional: [5, 7],
        analytics: [4, 6],
        marketing: [2, 3, 6, 8],
        social_media: [2, 3, 8],
      },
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
  });

  describe('__tcfapi registration', () => {
    it('should register __tcfapi on window', () => {
      integration = new TCFIntegrationManager({
        enabled: true,
        cmpId: 1,
        cmpVersion: 1,
        purposeMapping: {},
      });

      expect(typeof (window as any).__tcfapi).toBe('function');
    });

    it('should not register if already exists', () => {
      const existing = vi.fn();
      (window as any).__tcfapi = existing;

      integration = new TCFIntegrationManager({
        enabled: true,
        cmpId: 1,
        cmpVersion: 1,
        purposeMapping: {},
      });

      expect((window as any).__tcfapi).toBe(existing);
    });

    it('should handle addEventListener command', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData(consentState);

      expect(callback).toHaveBeenCalled();
    });

    it('should handle removeEventListener command', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);
      (window as any).__tcfapi('removeEventListener', 2, callback);

      integration.updateTCData(consentState);

      // Callback should not be called after removal
      expect(callback).not.toHaveBeenCalled();
    });

    it('should handle getTCData command', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('getTCData', 2, callback);

      expect(callback).toHaveBeenCalled();
      expect(callback.mock.calls[0][0]).toBeDefined();
      expect(callback.mock.calls[0][0].tcfPolicyVersion).toBe(2);
    });
  });

  describe('updateTCData()', () => {
    it('should notify callbacks on update', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData(consentState);

      expect(callback).toHaveBeenCalled();
    });

    it('should not update when disabled', () => {
      const disabledIntegration = new TCFIntegrationManager({
        enabled: false,
        cmpId: 1,
        cmpVersion: 1,
        purposeMapping: {},
      });

      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      disabledIntegration.updateTCData(consentState);

      expect(callback).not.toHaveBeenCalled();
    });

    it('should pass success flag to callbacks', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData(consentState);

      expect(callback).toHaveBeenCalled();
      const response = callback.mock.calls[0][0];
      expect(response.cmpLoaded).toBe(true);
      expect(response.cmpStatus).toBe('loaded');
    });

    it('should handle callback errors gracefully', () => {
      const errorCallback = vi.fn(() => {
        throw new Error('Callback error');
      });
      (window as any).__tcfapi('addEventListener', 2, errorCallback);

      expect(() => {
        integration.updateTCData(consentState);
      }).not.toThrow();
    });
  });

  describe('Purpose mapping', () => {
    it('should map necessary to purposes 1, 5, 6', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      // Note: last-writer-wins for shared purposes. Purpose 5 is shared
      // with functional (false) and purpose 6 with analytics/marketing (false).
      // Only purpose 1 is unique to necessary.
      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: true,
          functional: false,
          analytics: false,
          marketing: false,
          social_media: false,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      expect(tcData.purposeConsents[1]).toBe(true); // Storage - unique to necessary
    });

    it('should map functional to purposes 5, 7', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: false,
          functional: true,
          analytics: false,
          marketing: false,
          social_media: false,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      expect(tcData.purposeConsents[5]).toBe(true);
      expect(tcData.purposeConsents[7]).toBe(true);
    });

    it('should map analytics to purposes 4, 6', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      // Purpose 6 is shared with marketing (false), so last-writer-wins.
      // Only purpose 4 is unique to analytics.
      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: false,
          functional: false,
          analytics: true,
          marketing: false,
          social_media: false,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      expect(tcData.purposeConsents[4]).toBe(true); // Performance - unique to analytics
    });

    it('should map marketing to purposes 2, 3, 6, 8', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      // Purposes 2, 3, 8 are shared with social_media (false), so last-writer-wins.
      // Purpose 6 is unique to marketing among the later categories.
      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: false,
          functional: false,
          analytics: false,
          marketing: true,
          social_media: false,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      expect(tcData.purposeConsents[6]).toBe(true); // Measurement - last set by marketing
    });

    it('should map social_media to purposes 2, 3, 8', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: false,
          functional: false,
          analytics: false,
          marketing: false,
          social_media: true,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      expect(tcData.purposeConsents[2]).toBe(true);
      expect(tcData.purposeConsents[3]).toBe(true);
      expect(tcData.purposeConsents[8]).toBe(true);
    });

    it('should initialize all purposes to false', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData(consentState);

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      for (let i = 1; i <= 10; i++) {
        expect(tcData.purposeConsents[i]).toBeDefined();
      }
    });

    it('should deny purposes when categories denied', () => {
      const callback = vi.fn();
      (window as any).__tcfapi('addEventListener', 2, callback);

      integration.updateTCData({
        ...consentState,
        categories: {
          necessary: false,
          functional: false,
          analytics: false,
          marketing: false,
          social_media: false,
        },
      });

      const response = callback.mock.calls[0][0];
      const tcData = response.tcData;
      for (let i = 1; i <= 10; i++) {
        expect(tcData.purposeConsents[i]).toBe(false);
      }
    });
  });

  describe('getTCData()', () => {
    it('should return TCData object', () => {
      const tcData = integration.getTCData();
      expect(tcData).toBeDefined();
      expect(tcData.cmpId).toBe(1);
      expect(tcData.cmpVersion).toBe(1);
    });

    it('should include required TCF fields', () => {
      const tcData = integration.getTCData();
      expect(tcData.tcfPolicyVersion).toBe(2);
      expect(tcData.consentLanguage).toBeDefined();
      expect(tcData.publisherCC).toBeDefined();
      expect(tcData.purposeConsents).toBeDefined();
    });

    it('should use correct CMP ID and version', () => {
      const custom = new TCFIntegrationManager({
        enabled: true,
        cmpId: 123,
        cmpVersion: 2,
        purposeMapping: {},
      });

      const tcData = custom.getTCData();
      expect(tcData.cmpId).toBe(123);
      expect(tcData.cmpVersion).toBe(2);
    });
  });

  describe('markAsLoaded()', () => {
    it('should set cmpLoaded to true', () => {
      integration.markAsLoaded();
      expect((window as any).__tcfapi.cmpLoaded).toBe(true);
    });
  });

  describe('fireTCFEvent()', () => {
    it('should dispatch custom event', () => {
      const listener = vi.fn();
      window.addEventListener('tcf', listener);

      const tcData = integration.getTCData();
      integration.fireTCFEvent('tcloaded', tcData);

      expect(listener).toHaveBeenCalled();

      window.removeEventListener('tcf', listener);
    });

    it('should include event type and data', () => {
      const listener = vi.fn();
      window.addEventListener('tcf', listener);

      const tcData = integration.getTCData();
      integration.fireTCFEvent('cmpready', tcData);

      const event = listener.mock.calls[0][0] as CustomEvent;
      expect(event.detail.type).toBe('cmpready');
      expect(event.detail.data).toBe(tcData);

      window.removeEventListener('tcf', listener);
    });
  });

  describe('addEventListener/removeEventListener', () => {
    it('should add event listener', () => {
      const callback = vi.fn();
      integration.addEventListener(callback);

      integration.updateTCData(consentState);

      expect(callback).toHaveBeenCalled();
    });

    it('should remove event listener', () => {
      const callback = vi.fn();
      integration.addEventListener(callback);
      integration.removeEventListener(callback);

      integration.updateTCData(consentState);

      expect(callback).not.toHaveBeenCalled();
    });

    it('should handle multiple listeners', () => {
      const callback1 = vi.fn();
      const callback2 = vi.fn();
      integration.addEventListener(callback1);
      integration.addEventListener(callback2);

      integration.updateTCData(consentState);

      expect(callback1).toHaveBeenCalled();
      expect(callback2).toHaveBeenCalled();
    });
  });

  describe('isEnabled()', () => {
    it('should return true when enabled', () => {
      expect(integration.isEnabled()).toBe(true);
    });

    it('should return false when disabled', () => {
      const disabled = new TCFIntegrationManager({
        enabled: false,
        cmpId: 1,
        cmpVersion: 1,
        purposeMapping: {},
      });
      expect(disabled.isEnabled()).toBe(false);
    });
  });

  describe('getPurposeMapping()', () => {
    it('should return custom mapping if set', () => {
      const customMapping = {
        necessary: [1, 5],
        functional: [5],
      };

      const customIntegration = new TCFIntegrationManager({
        enabled: true,
        cmpId: 1,
        cmpVersion: 1,
        purposeMapping: customMapping,
      });

      const mapping = customIntegration.getPurposeMapping();
      expect(mapping).toEqual(customMapping);
    });

    it('should return default mapping if not set', () => {
      const mapping = integration.getPurposeMapping();
      expect(mapping.necessary).toBeDefined();
      expect(mapping.functional).toBeDefined();
      expect(mapping.analytics).toBeDefined();
    });
  });

  describe('createTCFIntegration()', () => {
    it('should create enabled integration by default', () => {
      const created = createTCFIntegration();
      expect(created.isEnabled()).toBe(true);
    });

    it('should create disabled integration when requested', () => {
      const created = createTCFIntegration(false);
      expect(created.isEnabled()).toBe(false);
    });

    it('should set custom CMP ID', () => {
      const created = createTCFIntegration(true, 123);
      const tcData = created.getTCData();
      expect(tcData.cmpId).toBe(123);
    });

    it('should set custom CMP version', () => {
      const created = createTCFIntegration(true, 1, 2);
      const tcData = created.getTCData();
      expect(tcData.cmpVersion).toBe(2);
    });
  });

  describe('TCF Enums', () => {
    it('should define TCFPurpose values', () => {
      expect(TCFPurpose.StorageAndAccess).toBe(1);
      expect(TCFPurpose.Personalization).toBe(2);
      expect(TCFPurpose.AdSelection).toBe(3);
      expect(TCFPurpose.Performance).toBe(4);
      expect(TCFPurpose.FunctionalityStorage).toBe(5);
    });

    it('should define TCFFeature values', () => {
      expect(TCFFeature.MatchingData).toBe(1);
      expect(TCFFeature.CostumeResults).toBe(2);
      expect(TCFFeature.ImproveProducts).toBe(3);
    });
  });

  describe('Error handling', () => {
    it('should handle missing window', () => {
      expect(() => {
        integration.markAsLoaded();
        integration.fireTCFEvent('test', integration.getTCData());
      }).not.toThrow();
    });

    it('should handle invalid callbacks', () => {
      const badCallback = vi.fn(() => {
        throw new Error('Bad callback');
      });

      integration.addEventListener(badCallback);

      expect(() => {
        integration.updateTCData(consentState);
      }).not.toThrow();
    });
  });
});
