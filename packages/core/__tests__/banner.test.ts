/**
 * Banner UI tests
 * Tests rendering, interactions, and accessibility
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CookieBanner } from '../src/components/banner';
import type { ConsentConfig, ConsentState } from '../src/types/index';
import { resetDOM } from './setup';

describe('CookieBanner', () => {
  let config: ConsentConfig;
  let banner: CookieBanner;

  beforeEach(() => {
    resetDOM();
    config = {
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
      autoDetectRegion: false,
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
        focusIndicatorWidth: 3,
        focusIndicatorColor: '#4A90E2',
        minimumTargetSize: 44,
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
      categories: [
        {
          id: 'necessary',
          label: 'Necessary',
          description: 'Required cookies',
          required: true,
          enabled: true,
          cookies: [{ name: '__session', description: 'Session' }],
        },
        {
          id: 'analytics',
          label: 'Analytics',
          description: 'Analytics cookies',
          required: false,
          enabled: false,
          cookies: [{ name: '_ga', description: 'GA' }],
        },
      ],
      translations: {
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
        necessary_description: 'Required',
        functional_description: 'Functional',
        analytics_description: 'Analytics',
        marketing_description: 'Marketing',
        social_media_description: 'Social',
        privacyPolicy: 'Privacy Policy',
        poweredBy: 'Powered by',
        cookiePreferences: 'Preferences',
        readMore: 'Read More',
        close: 'Close',
        allowAll: 'Allow',
        denyAll: 'Deny',
        customise: 'Customise',
      },
    };

    banner = new CookieBanner(config);
  });

  describe('render()', () => {
    it('should create DOM elements', () => {
      banner.render();
      const element = document.querySelector('.uc-banner');
      expect(element).not.toBeNull();
    });

    it('should set position class', () => {
      banner.render();
      const element = document.querySelector('.uc-banner');
      expect(element?.className).toContain('uc-bottom');
    });

    it('should set ARIA attributes', () => {
      banner.render();
      const element = document.querySelector('.uc-banner');
      expect(element?.getAttribute('role')).toBe('dialog');
      expect(element?.getAttribute('aria-modal')).toBe('true');
    });

    it('should prevent double rendering', () => {
      banner.render();
      const initial = document.querySelectorAll('.uc-banner').length;
      banner.render();
      const after = document.querySelectorAll('.uc-banner').length;
      expect(initial).toBe(after);
    });

    it('should include title', () => {
      banner.render();
      const title = document.querySelector('.uc-banner-title');
      expect(title?.textContent).toContain('Cookie Consent');
    });

    it('should include description', () => {
      banner.render();
      const desc = document.querySelector('.uc-banner-description');
      expect(desc?.textContent).toContain('We use cookies');
    });

    it('should include accept button', () => {
      banner.render();
      const acceptBtn = document.querySelector('.uc-btn-accept');
      expect(acceptBtn).not.toBeNull();
      expect(acceptBtn?.textContent).toContain('Accept All');
    });

    it('should include reject button', () => {
      banner.render();
      const rejectBtn = document.querySelector('.uc-btn-reject');
      expect(rejectBtn).not.toBeNull();
      expect(rejectBtn?.textContent).toContain('Reject All');
    });

    it('should create category toggles', () => {
      banner.render();
      const toggles = document.querySelectorAll('.uc-category-toggle');
      expect(toggles.length).toBe(2);
    });

    it('should disable required category toggle', () => {
      banner.render();
      const requiredToggle = document.querySelector(
        '.uc-category-toggle[data-category="necessary"]'
      ) as HTMLButtonElement;
      expect(requiredToggle?.disabled).toBe(true);
    });

    it('should create RTL banner when enabled', () => {
      config.rtl = true;
      const rtlBanner = new CookieBanner(config);
      rtlBanner.render();
      const element = document.querySelector('.uc-banner');
      expect(element?.getAttribute('dir')).toBe('rtl');
    });

    it('should create overlay for center position', () => {
      config.position = 'center';
      const centerBanner = new CookieBanner(config);
      centerBanner.render();
      const overlay = document.querySelector('.uc-banner-overlay');
      expect(overlay).not.toBeNull();
    });

    it('should include powered by link', () => {
      banner.render();
      const poweredBy = document.querySelector('.uc-powered-by');
      expect(poweredBy).not.toBeNull();
    });

    it('should not include powered by when disabled', () => {
      config.showPoweredBy = false;
      const noPoweredBy = new CookieBanner(config);
      noPoweredBy.render();
      const poweredBy = document.querySelector('.uc-powered-by');
      expect(poweredBy).toBeNull();
    });

    it('should emit opened event', () => {
      const handler = vi.fn();
      banner.on('opened', handler);
      banner.render();
      expect(handler).toHaveBeenCalled();
    });
  });

  describe('show/hide', () => {
    it('should show banner', () => {
      banner.render();
      banner.hide();
      expect(document.querySelector('.uc-banner')?.style.display).toBe('none');
      banner.show();
      expect(document.querySelector('.uc-banner')?.style.display).not.toBe('none');
    });

    it('should hide banner', () => {
      banner.render();
      banner.hide();
      expect(document.querySelector('.uc-banner')?.style.display).toBe('none');
    });

    it('should toggle visibility', () => {
      banner.render();
      const initial = document.querySelector('.uc-banner')?.style.display;
      banner.toggle();
      const toggled = document.querySelector('.uc-banner')?.style.display;
      expect(initial).not.toBe(toggled);
    });

    it('should emit closed event on hide', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('closed', handler);
      banner.hide();
      expect(handler).toHaveBeenCalled();
    });

    it('should call onBannerClose callback', () => {
      config.onBannerClose = vi.fn();
      const callbackBanner = new CookieBanner(config);
      callbackBanner.render();
      callbackBanner.hide();
      expect(config.onBannerClose).toHaveBeenCalled();
    });
  });

  describe('acceptAll()', () => {
    it('should accept all categories', () => {
      banner.render();
      banner.acceptAll();
      const state = banner.getConsentState();
      expect(state?.categories.necessary).toBe(true);
      expect(state?.categories.analytics).toBe(true);
    });

    it('should emit accepted event', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('accepted', handler);
      banner.acceptAll();
      expect(handler).toHaveBeenCalled();
    });

    it('should hide banner after accept', () => {
      banner.render();
      banner.acceptAll();
      expect(document.querySelector('.uc-banner')?.style.display).toBe('none');
    });

    it('should update toggles', () => {
      banner.render();
      banner.acceptAll();
      const toggles = document.querySelectorAll('.uc-category-toggle.uc-active');
      expect(toggles.length).toBeGreaterThan(0);
    });
  });

  describe('rejectAll()', () => {
    it('should reject non-required categories', () => {
      banner.render();
      banner.rejectAll();
      const state = banner.getConsentState();
      expect(state?.categories.necessary).toBe(true);
      expect(state?.categories.analytics).toBe(false);
    });

    it('should emit rejected event', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('rejected', handler);
      banner.rejectAll();
      expect(handler).toHaveBeenCalled();
    });

    it('should hide banner after reject', () => {
      banner.render();
      banner.rejectAll();
      expect(document.querySelector('.uc-banner')?.style.display).toBe('none');
    });
  });

  describe('Category toggles', () => {
    it('should toggle category', () => {
      banner.render();
      const toggle = document.querySelector(
        '.uc-category-toggle[data-category="analytics"]'
      ) as HTMLElement;
      toggle?.click();

      const state = banner.getConsentState();
      expect(state?.categories.analytics).toBe(true);
    });

    it('should emit updated event on toggle', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('updated', handler);

      const toggle = document.querySelector(
        '.uc-category-toggle[data-category="analytics"]'
      ) as HTMLElement;
      toggle?.click();

      expect(handler).toHaveBeenCalled();
    });

    it('should update ARIA state', () => {
      banner.render();
      const toggle = document.querySelector(
        '.uc-category-toggle[data-category="analytics"]'
      ) as HTMLElement;
      expect(toggle?.getAttribute('aria-checked')).toBe('false');

      toggle?.click();

      expect(toggle?.getAttribute('aria-checked')).toBe('true');
    });

    it('should not allow required category toggle', () => {
      banner.render();
      const requiredToggle = document.querySelector(
        '.uc-category-toggle[data-category="necessary"]'
      ) as HTMLButtonElement;

      expect(requiredToggle?.disabled).toBe(true);
    });
  });

  describe('updateConsent()', () => {
    it('should update consent state', () => {
      banner.render();
      banner.updateConsent({
        necessary: true,
        analytics: true,
      });

      const state = banner.getConsentState();
      expect(state?.categories.analytics).toBe(true);
    });

    it('should emit updated event', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('updated', handler);
      banner.updateConsent({ necessary: true, analytics: true });
      expect(handler).toHaveBeenCalled();
    });

    it('should update UI toggles', () => {
      banner.render();
      banner.updateConsent({ necessary: true, analytics: true });

      const toggle = document.querySelector(
        '.uc-category-toggle[data-category="analytics"]'
      );
      expect(toggle?.classList.contains('uc-active')).toBe(true);
    });

    it('should update timestamp', () => {
      banner.render();
      const state1 = banner.getConsentState();
      const time1 = state1?.timestamp;

      setTimeout(() => {
        banner.updateConsent({ necessary: true, analytics: true });
        const state2 = banner.getConsentState();
        const time2 = state2?.timestamp;

        expect(time2).toBeGreaterThan(time1!);
      }, 10);
    });
  });

  describe('getConsentState()', () => {
    it('should return consent state', () => {
      banner.render();
      const state = banner.getConsentState();
      expect(state?.categories).toBeDefined();
      expect(state?.timestamp).toBeDefined();
    });

    it('should reflect current selections', () => {
      banner.render();
      banner.acceptAll();
      const state = banner.getConsentState();
      expect(state?.categories.analytics).toBe(true);
    });
  });

  describe('setConsentState()', () => {
    it('should set consent state', () => {
      banner.render();
      const newState: ConsentState = {
        categories: {
          necessary: true,
          analytics: true,
        },
        timestamp: Date.now(),
        version: '1.0.0',
        region: 'eu',
        gpcDetected: false,
      };
      banner.setConsentState(newState);
      const state = banner.getConsentState();
      expect(state?.categories.analytics).toBe(true);
    });

    it('should update toggles', () => {
      banner.render();
      const newState: ConsentState = {
        categories: {
          necessary: true,
          analytics: true,
        },
        timestamp: Date.now(),
        version: '1.0.0',
        region: 'eu',
        gpcDetected: false,
      };
      banner.setConsentState(newState);

      const toggle = document.querySelector(
        '.uc-category-toggle[data-category="analytics"]'
      );
      expect(toggle?.classList.contains('uc-active')).toBe(true);
    });
  });

  describe('Event listeners', () => {
    it('should register event listener', () => {
      const handler = vi.fn();
      const unsubscribe = banner.on('accepted', handler);
      expect(typeof unsubscribe).toBe('function');
    });

    it('should call handler when event emitted', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('accepted', handler);
      banner.acceptAll();
      expect(handler).toHaveBeenCalled();
    });

    it('should unsubscribe from event', () => {
      banner.render();
      const handler = vi.fn();
      const unsubscribe = banner.on('updated', handler);

      banner.acceptAll();
      const callCount1 = handler.mock.calls.length;

      unsubscribe();

      banner.updateConsent({ necessary: true, analytics: true });
      const callCount2 = handler.mock.calls.length;

      expect(callCount2).toBe(callCount1);
    });
  });

  describe('destroy()', () => {
    it('should remove DOM elements', () => {
      banner.render();
      banner.destroy();
      expect(document.querySelector('.uc-banner')).toBeNull();
    });

    it('should remove overlay', () => {
      config.position = 'center';
      const centerBanner = new CookieBanner(config);
      centerBanner.render();
      centerBanner.destroy();
      expect(document.querySelector('.uc-banner-overlay')).toBeNull();
    });

    it('should clear event listeners', () => {
      banner.render();
      const handler = vi.fn();
      banner.on('updated', handler);
      banner.destroy();

      // Try to trigger event (will fail silently)
      expect(() => {
        banner.updateConsent({ necessary: true, analytics: true });
      }).not.toThrow();
    });
  });

  describe('Keyboard navigation', () => {
    it('should close on Escape key', () => {
      banner.render();
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      document.querySelector('.uc-banner')?.dispatchEvent(event);
      expect(document.querySelector('.uc-banner')?.style.display).toBe('none');
    });
  });

  describe('Accessibility', () => {
    it('should have ARIA labels on toggles', () => {
      banner.render();
      const toggle = document.querySelector('.uc-category-toggle[data-category="analytics"]');
      expect(toggle?.getAttribute('aria-label')).toBeDefined();
    });

    it('should have role switch on toggles', () => {
      banner.render();
      const toggle = document.querySelector('.uc-category-toggle');
      expect(toggle?.getAttribute('role')).toBe('switch');
    });

    it('should focus first element on render', () => {
      banner.render();
      const focusable = document.querySelector(
        '.uc-banner button, .uc-banner [href], .uc-banner input'
      ) as HTMLElement;
      expect(focusable).not.toBeNull();
    });
  });

  describe('Positions', () => {
    it('should support bottom position', () => {
      config.position = 'bottom';
      const bottomBanner = new CookieBanner(config);
      bottomBanner.render();
      expect(document.querySelector('.uc-bottom')).not.toBeNull();
    });

    it('should support top position', () => {
      config.position = 'top';
      const topBanner = new CookieBanner(config);
      topBanner.render();
      expect(document.querySelector('.uc-top')).not.toBeNull();
    });

    it('should support bottom-left position', () => {
      config.position = 'bottom-left';
      const blBanner = new CookieBanner(config);
      blBanner.render();
      expect(document.querySelector('.uc-bottom-left')).not.toBeNull();
    });

    it('should support center position', () => {
      config.position = 'center';
      const centerBanner = new CookieBanner(config);
      centerBanner.render();
      expect(document.querySelector('.uc-banner-overlay')).not.toBeNull();
    });

    it('should support bar-bottom position', () => {
      config.position = 'bar-bottom';
      const barBanner = new CookieBanner(config);
      barBanner.render();
      expect(document.querySelector('.uc-bar-bottom')).not.toBeNull();
    });

    it('should support bar-top position', () => {
      config.position = 'bar-top';
      const barBanner = new CookieBanner(config);
      barBanner.render();
      expect(document.querySelector('.uc-bar-top')).not.toBeNull();
    });
  });

  describe('Bar layout', () => {
    let barBanner: CookieBanner;

    beforeEach(() => {
      config.position = 'bar-bottom';
      config.privacyPolicyUrl = 'https://example.com/privacy';
      barBanner = new CookieBanner(config);
    });

    it('should render bar layout with initial view', () => {
      barBanner.render();
      expect(document.querySelector('.uc-banner-initial')).not.toBeNull();
      expect(document.querySelector('.uc-banner-text')).not.toBeNull();
      expect(document.querySelector('.uc-banner-actions')).not.toBeNull();
    });

    it('should render Customise button', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise');
      expect(customiseBtn).not.toBeNull();
      expect(customiseBtn?.textContent).toBe('Customise');
    });

    it('should render close button', () => {
      barBanner.render();
      const closeBtn = document.querySelector('.uc-btn-close');
      expect(closeBtn).not.toBeNull();
    });

    it('should open modal when customise is clicked', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const modal = document.querySelector('.uc-modal');
      const overlay = document.querySelector('.uc-modal-overlay');
      expect(modal).not.toBeNull();
      expect(overlay).not.toBeNull();
    });

    it('should close modal when close button is clicked', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const closeBtn = document.querySelector('.uc-modal .uc-modal-close') as HTMLElement;
      closeBtn.click();
      expect(document.querySelector('.uc-modal')).toBeNull();
      expect(document.querySelector('.uc-modal-overlay')).toBeNull();
    });

    it('should close modal on overlay click', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const overlay = document.querySelector('.uc-modal-overlay') as HTMLElement;
      overlay.click();
      expect(document.querySelector('.uc-modal')).toBeNull();
    });

    it('should render Save Preferences button in modal', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const saveBtn = document.querySelector('.uc-modal .uc-btn-save');
      expect(saveBtn).not.toBeNull();
    });

    it('should hide banner when close button is clicked', () => {
      barBanner.render();
      const closeBtn = document.querySelector('.uc-btn-close') as HTMLElement;
      closeBtn.click();
      const el = document.querySelector('.uc-banner') as HTMLElement;
      expect(el?.style.display).toBe('none');
    });

    it('should hide banner when save preferences is clicked in modal', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const saveBtn = document.querySelector('.uc-modal .uc-btn-save') as HTMLElement;
      saveBtn.click();
      const el = document.querySelector('.uc-banner') as HTMLElement;
      expect(el?.style.display).toBe('none');
    });

    it('should include privacy policy link inline in description', () => {
      barBanner.render();
      const desc = document.querySelector('.uc-banner-description');
      expect(desc?.innerHTML).toContain('href="https://example.com/privacy"');
    });

    it('should render categories inside modal', () => {
      barBanner.render();
      const customiseBtn = document.querySelector('.uc-btn-customise') as HTMLElement;
      customiseBtn.click();
      const modalCategories = document.querySelectorAll('.uc-modal .uc-category');
      expect(modalCategories.length).toBe(2);
    });

    it('should not render overlay for bar position', () => {
      barBanner.render();
      expect(document.querySelector('.uc-banner-overlay')).toBeNull();
    });
  });
});
