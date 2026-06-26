/**
 * IAB TCF v2.2 (Transparency & Consent Framework) integration
 * Hooks for CMP integration and TCF compliance
 */

import type { ConsentState, TCFIntegration } from '../types/index.js';

/**
 * TCF v2.2 Purpose IDs
 * Used for mapping consent to IAB purposes
 */
export enum TCFPurpose {
  StorageAndAccess = 1,
  Personalization = 2,
  AdSelection = 3,
  Performance = 4,
  FunctionalityStorage = 5,
  AdMeasurement = 6,
  ContentSelection = 7,
  PersonalizationMeasurement = 8,
  SensitiveDataProcessing = 9,
  OffDeviceMeasurement = 10,
}

/**
 * TCF Feature IDs
 */
export enum TCFFeature {
  MatchingData = 1,
  CostumeResults = 2,
  ImproveProducts = 3,
}

/**
 * TCF API response
 */
export interface TCFAPIResponse {
  cmpLoaded: boolean;
  cmpStatus: 'loading' | 'loaded' | 'error';
  gvlData: any;
  tcData: TCData;
}

/**
 * TCF Transparency & Consent Data
 */
export interface TCData {
  cmpId: number;
  cmpVersion: number;
  consentLanguage: string;
  tcfPolicyVersion: number;
  isServiceSpecific: boolean;
  useNonStandardStacks: boolean;
  publisherCC: string;
  purposeOneTreatedAsNonConsent: boolean;
  purposeOneStackRestricted: boolean;
  specialFeatureOptins: number[];
  purposeConsents: Record<string, boolean>;
  purposeLegitimateInterests: Record<string, boolean>;
  vendorConsents: Record<string, boolean>;
  vendorLegitimateInterests: Record<string, boolean>;
}

/**
 * Manages IAB TCF v2.2 integration
 */
export class TCFIntegrationManager {
  private config: TCFIntegration;
  private tcfStubCallbacks: Array<(response: TCFAPIResponse) => void> = [];

  /**
   * Creates a new TCF integration manager
   *
   * @param config TCF configuration
   */
  constructor(config: TCFIntegration) {
    this.config = config;
    if (config.enabled) {
      this.registerTCFStub();
    }
  }

  /**
   * Registers __tcfapi stub for CMP communication
   * This allows vendors to call the TCF API before CMP loads
   */
  private registerTCFStub(): void {
    if (typeof window === 'undefined') {
      return;
    }

    // Check if __tcfapi already exists
    const existingAPI = (window as any).__tcfapi;
    if (typeof existingAPI === 'function') {
      // TCF API already registered (another CMP is loaded)
      return;
    }

    // Create the __tcfapi stub
    (window as any).__tcfapi = (
      command: string,
      _version: number,
      callback: (response: any) => void,
      _parameter?: any
    ) => {
      // Queue callback if CMP not yet loaded
      if (command === 'addEventListener') {
        this.tcfStubCallbacks.push(callback);
      } else if (command === 'removeEventListener') {
        // Remove callback
        const index = this.tcfStubCallbacks.indexOf(callback);
        if (index > -1) {
          this.tcfStubCallbacks.splice(index, 1);
        }
      } else if (command === 'getTCData') {
        // Return current TC data
        callback(this.getTCData());
      }
    };

    // Mark that we're a CMP
    (window as any).__tcfapi.cmpLoaded = false;
  }

  /**
   * Marks TCF API as loaded
   */
  public markAsLoaded(): void {
    if (typeof window !== 'undefined') {
      const api = (window as any).__tcfapi;
      if (api) {
        api.cmpLoaded = true;
      }
    }
  }

  /**
   * Updates TCF consent data from consent state
   *
   * @param consentState Current consent state
   */
  public updateTCData(consentState: ConsentState): void {
    if (!this.config.enabled) {
      return;
    }

    // Map consent categories to TCF purposes
    const tcData = this.mapToTCData(consentState);
    const response: TCFAPIResponse = {
      cmpLoaded: true,
      cmpStatus: 'loaded',
      gvlData: null,
      tcData,
    };

    // Notify all registered callbacks
    for (const callback of this.tcfStubCallbacks) {
      try {
        callback(response);
      } catch (error) {
        console.warn('Error calling TCF callback:', error);
      }
    }
  }

  /**
   * Maps consent categories to TCF data
   *
   * @param consentState Consent state
   * @returns TCF data object
   */
  private mapToTCData(consentState: ConsentState): TCData {
    const purposeMapping = this.config.purposeMapping || this.getDefaultPurposeMapping();

    const purposeConsents: Record<string, boolean> = {};

    // Initialize all purposes
    for (let i = 1; i <= 10; i++) {
      purposeConsents[i] = false;
    }

    // Map categories to purposes
    for (const [category, purposes] of Object.entries(purposeMapping)) {
      const allowed = consentState.categories[category] === true;

      for (const purpose of purposes) {
        purposeConsents[purpose] = allowed;
      }
    }

    return {
      cmpId: this.config.cmpId || 0,
      cmpVersion: this.config.cmpVersion || 2,
      consentLanguage: typeof navigator !== 'undefined' ? navigator.language : 'en',
      tcfPolicyVersion: 2,
      isServiceSpecific: false,
      useNonStandardStacks: false,
      publisherCC: consentState.region,
      purposeOneTreatedAsNonConsent: false,
      purposeOneStackRestricted: false,
      specialFeatureOptins: [],
      purposeConsents,
      purposeLegitimateInterests: {},
      vendorConsents: {},
      vendorLegitimateInterests: {},
    };
  }

  /**
   * Gets default TCF purpose mapping
   * Maps cookie categories to IAB TCF purposes
   *
   * @returns Default purpose mapping
   */
  private getDefaultPurposeMapping(): Record<string, number[]> {
    return {
      necessary: [1, 5, 6], // Storage, Functional, Measurement
      functional: [5, 7], // Functional, Content Selection
      analytics: [4, 6], // Performance, Ad Measurement
      marketing: [2, 3, 6, 8], // Personalization, Ad Selection, Measurement, Personalization Measurement
      social_media: [2, 3, 8], // Personalization, Ad Selection, Personalization Measurement
    };
  }

  /**
   * Gets current TCF data
   *
   * @returns Current TCF data
   */
  public getTCData(): TCData {
    // Return a default TCF data object
    // In real implementation, would return actual current state
    return {
      cmpId: this.config.cmpId || 0,
      cmpVersion: this.config.cmpVersion || 2,
      consentLanguage: typeof navigator !== 'undefined' ? navigator.language : 'en',
      tcfPolicyVersion: 2,
      isServiceSpecific: false,
      useNonStandardStacks: false,
      publisherCC: 'US',
      purposeOneTreatedAsNonConsent: false,
      purposeOneStackRestricted: false,
      specialFeatureOptins: [],
      purposeConsents: {},
      purposeLegitimateInterests: {},
      vendorConsents: {},
      vendorLegitimateInterests: {},
    };
  }

  /**
   * Fires TCF event to listeners
   *
   * @param eventType Event type ('tcloaded', 'cmpready', 'onConsent', 'onChange')
   * @param data TCF data to send
   */
  public fireTCFEvent(eventType: string, data: TCData): void {
    if (typeof window === 'undefined') {
      return;
    }

    // Dispatch custom event for listeners
    const event = new CustomEvent('tcf', {
      detail: {
        type: eventType,
        data,
      },
    });

    window.dispatchEvent(event);
  }

  /**
   * Registers a TCF event listener
   *
   * @param callback Callback function
   */
  public addEventListener(callback: (response: TCFAPIResponse) => void): void {
    this.tcfStubCallbacks.push(callback);
  }

  /**
   * Removes a TCF event listener
   *
   * @param callback Callback function
   */
  public removeEventListener(callback: (response: TCFAPIResponse) => void): void {
    const index = this.tcfStubCallbacks.indexOf(callback);
    if (index > -1) {
      this.tcfStubCallbacks.splice(index, 1);
    }
  }

  /**
   * Checks if TCF integration is enabled
   *
   * @returns True if enabled
   */
  public isEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Gets purpose mapping
   *
   * @returns Purpose mapping
   */
  public getPurposeMapping(): Record<string, number[]> {
    return this.config.purposeMapping || this.getDefaultPurposeMapping();
  }
}

/**
 * Helper function to create TCF integration
 *
 * @param enabled Whether to enable TCF
 * @param cmpId CMP ID for IAB
 * @param cmpVersion CMP version
 * @returns TCF integration manager instance
 */
export function createTCFIntegration(
  enabled: boolean = true,
  cmpId?: number,
  cmpVersion?: number
): TCFIntegrationManager {
  return new TCFIntegrationManager({
    enabled,
    cmpId,
    cmpVersion,
    purposeMapping: {},
  });
}
