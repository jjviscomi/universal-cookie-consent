/**
 * Test setup file
 * Mocks DOM, window, navigator, and other globals for jsdom environment
 */

import { expect, afterEach, beforeEach, vi } from 'vitest';

// Mock document.cookie with full cookie string storage
let cookieStore: Record<string, string> = {};
let lastCookieString: string = '';

Object.defineProperty(document, 'cookie', {
  get() {
    return lastCookieString;
  },
  set(cookie: string) {
    lastCookieString = cookie;
    const [pair] = cookie.split(';');
    if (!pair) return;

    const [name, value] = pair.split('=');
    if (!name) return;

    const trimmedName = name.trim();

    // Check if this is a delete operation (value empty or expires in past)
    if (!value || cookie.includes('Expires=Thu, 01 Jan 1970')) {
      delete cookieStore[trimmedName];
    } else {
      cookieStore[trimmedName] = (value || '').trim();
    }
  },
});

// Mock scrollIntoView on HTMLElement
if (typeof HTMLElement !== 'undefined' && !HTMLElement.prototype.scrollIntoView) {
  HTMLElement.prototype.scrollIntoView = vi.fn();
}

// Mock focus method
const originalFocus = HTMLElement.prototype.focus;
if (!originalFocus || !originalFocus.toString().includes('native')) {
  HTMLElement.prototype.focus = function() {
    (this as any).__focused = true;
  };
}

// Mock navigator properties
Object.defineProperty(navigator, 'language', {
  value: 'en-US',
  configurable: true,
});

// Mock GPC
Object.defineProperty(navigator, 'globalPrivacyControl', {
  value: false,
  configurable: true,
});

// Mock Intl.DateTimeFormat
let currentMockTimezone = 'America/New_York';
const originalIntl = global.Intl;
const originalDateTimeFormat = originalIntl.DateTimeFormat;

beforeEach(() => {
  // Reset cookies
  cookieStore = {};
  lastCookieString = '';

  // Reset timezone to default
  currentMockTimezone = 'America/New_York';

  // Mock Intl.DateTimeFormat for timezone testing
  // Use a function that can be called with or without 'new'
  const mockDateTimeFormat = function (locales?: string | string[], options?: any) {
    return {
      resolvedOptions: () => ({
        timeZone: currentMockTimezone,
      }),
      format: (date?: Date | number) => '',
      formatToParts: (date?: Date | number) => [],
    };
  };

  // Make it work as a constructor too
  (mockDateTimeFormat as any).prototype = {};

  if (typeof global !== 'undefined' && global.Intl) {
    global.Intl.DateTimeFormat = mockDateTimeFormat as any;
  }

  if (typeof window !== 'undefined' && window.Intl) {
    window.Intl.DateTimeFormat = mockDateTimeFormat as any;
  }
});

afterEach(() => {
  // Clean up
  cookieStore = {};
  lastCookieString = '';
  currentMockTimezone = 'America/New_York';
  global.Intl.DateTimeFormat = originalDateTimeFormat;
  vi.clearAllMocks();
});

// Helper to set timezone for testing
export function setMockTimezone(timezone: string) {
  currentMockTimezone = timezone;
}

// Helper to set GPC
export function setMockGPC(enabled: boolean) {
  Object.defineProperty(navigator, 'globalPrivacyControl', {
    value: enabled,
    configurable: true,
  });
}

// Helper to set language
export function setMockLanguage(language: string) {
  Object.defineProperty(navigator, 'language', {
    value: language,
    configurable: true,
  });
}

// Helper to create/reset DOM
export function resetDOM() {
  document.body.innerHTML = '';
  cookieStore = {};
  // Clear TCF API if it exists
  if (typeof window !== 'undefined') {
    delete (window as any).__tcfapi;
  }
}

// Helper to get mock cookies
export function getMockCookies(): Record<string, string> {
  return { ...cookieStore };
}

// Helper to set mock cookie directly
export function setMockCookie(name: string, value: string) {
  cookieStore[name] = value;
}

// Custom matchers
expect.extend({
  toHaveValidCookie(received: Record<string, string>, cookieName: string) {
    const pass = cookieName in received && received[cookieName] !== '';
    return {
      message: () =>
        pass
          ? `expected ${cookieName} not to be a valid cookie`
          : `expected ${cookieName} to be a valid cookie`,
      pass,
    };
  },
});

// Declare custom matchers
declare global {
  namespace Vi {
    interface Matchers<R> {
      toHaveValidCookie(cookieName: string): R;
    }
  }
}

// Suppress console errors in tests
const originalError = console.error;
beforeEach(() => {
  console.error = vi.fn();
});

afterEach(() => {
  console.error = originalError;
});
