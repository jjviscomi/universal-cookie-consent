/**
 * Consent storage management
 * Handles reading and writing consent state to cookies
 */

import type { ConsentState, ConsentRecord } from '../types/index.js';

/**
 * Options for cookie storage
 */
export interface CookieStorageOptions {
  /** Cookie name */
  name: string;
  /** Cookie domain */
  domain?: string;
  /** Cookie path */
  path: string;
  /** Cookie expiry in days */
  expiry: number;
  /** SameSite attribute */
  sameSite: 'Strict' | 'Lax' | 'None';
  /** Secure flag */
  secure: boolean;
}

/**
 * Manages consent state storage in cookies
 */
export class ConsentStorage {
  private options: CookieStorageOptions;

  /**
   * Creates a new ConsentStorage instance
   *
   * @param options Cookie storage options
   */
  constructor(options: CookieStorageOptions) {
    this.options = options;
  }

  /**
   * Saves consent state to cookie
   * Uses base64 encoding for data safety
   *
   * @param state Consent state to save
   */
  public save(state: ConsentState): void {
    try {
      // Serialize and encode consent state
      const json = JSON.stringify(state);
      const encoded = this.encode(json);

      // Build cookie string
      let cookie = `${this.options.name}=${encoded}`;

      // Add path
      cookie += `; Path=${this.options.path}`;

      // Add domain if specified
      if (this.options.domain) {
        cookie += `; Domain=${this.options.domain}`;
      }

      // Add expiry
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + this.options.expiry);
      cookie += `; Expires=${expiryDate.toUTCString()}`;

      // Add SameSite
      cookie += `; SameSite=${this.options.sameSite}`;

      // Add Secure flag if enabled
      if (this.options.secure) {
        cookie += '; Secure';
      }

      // Set cookie
      if (typeof document !== 'undefined') {
        document.cookie = cookie;
      }
    } catch (error) {
      console.error('Failed to save consent state:', error);
    }
  }

  /**
   * Loads consent state from cookie
   *
   * @returns Consent state or null if not found or invalid
   */
  public load(): ConsentState | null {
    try {
      if (typeof document === 'undefined') {
        return null;
      }

      // Extract cookie value
      const cookieValue = this.getCookieValue(this.options.name);
      if (!cookieValue) {
        return null;
      }

      // Decode and parse
      const json = this.decode(cookieValue);
      const state = JSON.parse(json);

      // Validate structure
      if (this.isValidConsentState(state)) {
        return state;
      }

      return null;
    } catch (error) {
      console.error('Failed to load consent state:', error);
      return null;
    }
  }

  /**
   * Clears consent cookie
   */
  public clear(): void {
    try {
      if (typeof document === 'undefined') {
        return;
      }

      // Set cookie with past date to delete it
      let cookie = `${this.options.name}=; Path=${this.options.path}`;
      cookie += `; Expires=Thu, 01 Jan 1970 00:00:00 UTC`;

      if (this.options.domain) {
        cookie += `; Domain=${this.options.domain}`;
      }

      document.cookie = cookie;
    } catch (error) {
      console.error('Failed to clear consent cookie:', error);
    }
  }

  /**
   * Exports consent state for audit compliance
   *
   * @returns Consent record with metadata
   */
  public exportConsent(): ConsentRecord {
    const consentState = this.load();

    if (!consentState) {
      throw new Error('No consent state found to export');
    }

    return {
      consent: consentState,
      region: consentState.region,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
      timestamp: Date.now(),
      version: consentState.version,
    };
  }

  /**
   * Exports all consent data as JSON string
   * Suitable for audit and compliance records
   *
   * @returns JSON string representation of consent data
   */
  public exportAsJSON(): string {
    const record = this.exportConsent();
    return JSON.stringify(record, null, 2);
  }

  /**
   * Exports consent data as CSV format
   * Suitable for compliance reports
   *
   * @returns CSV formatted string
   */
  public exportAsCSV(): string {
    const record = this.exportConsent();
    const state = record.consent;

    const headers = [
      'timestamp',
      'region',
      'version',
      'userAgent',
      ...Object.keys(state.categories),
    ];

    const values = [
      record.timestamp,
      record.region,
      record.version,
      record.userAgent,
      ...Object.values(state.categories).map((v) => String(v)),
    ];

    return [headers, values].map((row) => row.map(escapeCSV).join(',')).join('\n');
  }

  /**
   * Gets all cookies related to this consent
   *
   * @returns Array of cookie entries
   */
  public getCookies(): string[] {
    if (typeof document === 'undefined') {
      return [];
    }

    const cookies: string[] = [];
    const cookiePairs = document.cookie.split(';');

    for (const pair of cookiePairs) {
      const [name] = pair.trim().split('=');
      if (name) {
        cookies.push(name);
      }
    }

    return cookies;
  }

  /**
   * Updates consent expiry date
   *
   * @param days New expiry in days
   */
  public updateExpiry(days: number): void {
    const state = this.load();
    if (state) {
      this.options.expiry = days;
      this.save(state);
    }
  }

  /**
   * Gets cookie value by name
   *
   * @param name Cookie name
   * @returns Cookie value or empty string
   */
  private getCookieValue(name: string): string {
    if (typeof document === 'undefined') {
      return '';
    }

    const cookies = document.cookie.split(';');

    for (const cookie of cookies) {
      const [cookieName, cookieValue] = cookie.trim().split('=');

      if (cookieName === name) {
        return cookieValue || '';
      }
    }

    return '';
  }

  /**
   * Encodes string to base64
   *
   * @param str String to encode
   * @returns Base64 encoded string
   */
  private encode(str: string): string {
    try {
      // Use TextEncoder and base64 encoding
      return btoa(unescape(encodeURIComponent(str)));
    } catch {
      // Fallback: return URL-safe encoding
      return encodeURIComponent(str);
    }
  }

  /**
   * Decodes base64 string
   *
   * @param str Base64 encoded string
   * @returns Decoded string
   */
  private decode(str: string): string {
    try {
      // Try base64 first
      return decodeURIComponent(escape(atob(str)));
    } catch {
      // Fallback: try URL decoding
      return decodeURIComponent(str);
    }
  }

  /**
   * Validates consent state structure
   *
   * @param state State to validate
   * @returns True if valid
   */
  private isValidConsentState(state: any): state is ConsentState {
    return (
      state &&
      typeof state === 'object' &&
      typeof state.categories === 'object' &&
      typeof state.timestamp === 'number' &&
      typeof state.version === 'string' &&
      typeof state.region === 'string' &&
      typeof state.gpcDetected === 'boolean'
    );
  }
}

/**
 * Escapes value for CSV output
 *
 * @param value Value to escape
 * @returns Escaped value
 */
function escapeCSV(value: any): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
