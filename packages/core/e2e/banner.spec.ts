import { test, expect, type Page } from '@playwright/test';

// ─── Helpers ────────────────────────────────────────────

/** Initialise a banner with optional config overrides and return it. */
async function initBanner(page: Page, overrides: Record<string, unknown> = {}) {
  await page.evaluate((cfg) => (window as any).__initBanner(cfg), overrides);
}

/** Tear down banner between tests. */
async function destroyBanner(page: Page) {
  await page.evaluate(() => (window as any).__destroyBanner());
}

// ─── Setup ──────────────────────────────────────────────

test.beforeEach(async ({ page }) => {
  await page.goto('/e2e/fixtures/');
  // Verify IIFE loaded
  const loaded = await page.evaluate(() => typeof (window as any).UniversalCookieConsent);
  expect(loaded).toBe('object');
});

test.afterEach(async ({ page }) => {
  await destroyBanner(page);
});

// ═══════════════════════════════════════════════════════════
// 1 · Banner Rendering
// ═══════════════════════════════════════════════════════════

test.describe('Banner rendering', () => {
  test('renders bar-bottom banner on the page', async ({ page }) => {
    await initBanner(page);
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();
    await expect(banner).toHaveClass(/uc-bar-bottom/);
  });

  test('renders bar-top banner when configured', async ({ page }) => {
    await initBanner(page, { position: 'bar-top' });
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();
    await expect(banner).toHaveClass(/uc-bar-top/);
  });

  test('renders center card banner when configured', async ({ page }) => {
    await initBanner(page, { position: 'center' });
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();
    await expect(banner).toHaveClass(/uc-center/);
    // Center mode should have an overlay
    await expect(page.locator('.uc-banner-overlay')).toBeVisible();
  });

  test('displays title text', async ({ page }) => {
    await initBanner(page);
    await expect(page.locator('.uc-banner-title')).toHaveText('We value your privacy');
  });

  test('displays description text', async ({ page }) => {
    await initBanner(page);
    await expect(page.locator('.uc-banner-description')).toContainText('We use cookies');
  });

  test('displays privacy policy link in description', async ({ page }) => {
    await initBanner(page);
    const link = page.locator('.uc-banner-description a[href="https://example.com/privacy"]');
    await expect(link).toBeVisible();
    await expect(link).toHaveText('Privacy Policy');
  });

  test('renders Accept All button', async ({ page }) => {
    await initBanner(page);
    const btn = page.locator('.uc-btn-accept');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Accept All');
  });

  test('renders Reject All button', async ({ page }) => {
    await initBanner(page);
    const btn = page.locator('.uc-btn-reject');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Reject All');
  });

  test('renders Customise button in bar mode', async ({ page }) => {
    await initBanner(page);
    const btn = page.locator('.uc-btn-customise');
    await expect(btn).toBeVisible();
    await expect(btn).toHaveText('Customise');
  });

  test('renders close button in bar mode', async ({ page }) => {
    await initBanner(page);
    await expect(page.locator('.uc-btn-close')).toBeVisible();
  });

  test('has correct ARIA attributes', async ({ page }) => {
    await initBanner(page);
    const banner = page.locator('.uc-banner');
    await expect(banner).toHaveAttribute('role', 'dialog');
    await expect(banner).toHaveAttribute('aria-label', 'Cookie Consent');
    await expect(banner).toHaveAttribute('aria-modal', 'true');
  });

  test('applies dark mode class when configured', async ({ page }) => {
    await initBanner(page, { theme: { darkMode: true } });
    await expect(page.locator('.uc-banner')).toHaveClass(/uc-dark/);
  });

  test('does not apply dark mode class by default', async ({ page }) => {
    await initBanner(page);
    const classes = await page.locator('.uc-banner').getAttribute('class');
    expect(classes).not.toContain('uc-dark');
  });

  test('applies RTL direction when configured', async ({ page }) => {
    await initBanner(page, { rtl: true });
    await expect(page.locator('.uc-banner')).toHaveAttribute('dir', 'rtl');
  });

  test('injects banner styles into document head', async ({ page }) => {
    await initBanner(page);
    const styleEl = page.locator('#uc-banner-styles');
    await expect(styleEl).toBeAttached();
  });
});

// ═══════════════════════════════════════════════════════════
// 2 · Accept / Reject / Close Actions
// ═══════════════════════════════════════════════════════════

test.describe('Banner actions', () => {
  test('Accept All hides the banner', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-accept').click();
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('Accept All enables all categories', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-accept').click();
    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.necessary).toBe(true);
    expect(state.categories.analytics).toBe(true);
    expect(state.categories.marketing).toBe(true);
  });

  test('Reject All hides the banner', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-banner .uc-btn-reject').click();
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('Reject All keeps required categories enabled', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-banner .uc-btn-reject').click();
    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.necessary).toBe(true);
    expect(state.categories.analytics).toBe(false);
    expect(state.categories.marketing).toBe(false);
  });

  test('Close button hides the banner', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-banner .uc-btn-close').click();
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('banner can be re-shown after being hidden', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-accept').click();
    await expect(page.locator('.uc-banner')).toBeHidden();

    await page.evaluate(() => (window as any).__banner.show());
    await expect(page.locator('.uc-banner')).toBeVisible();
  });
});

// ═══════════════════════════════════════════════════════════
// 3 · Customise Modal
// ═══════════════════════════════════════════════════════════

test.describe('Customise modal', () => {
  test('Customise button opens the modal', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    await expect(page.locator('.uc-modal')).toBeVisible();
    await expect(page.locator('.uc-modal-overlay')).toBeVisible();
  });

  test('modal has correct ARIA attributes', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const modal = page.locator('.uc-modal');
    await expect(modal).toHaveAttribute('role', 'dialog');
    await expect(modal).toHaveAttribute('aria-label', 'Cookie Preferences');
    await expect(modal).toHaveAttribute('aria-modal', 'true');
  });

  test('modal displays Cookie Preferences title', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal-title')).toHaveText('Cookie Preferences');
  });

  test('modal renders all categories', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const categories = page.locator('.uc-modal .uc-category');
    await expect(categories).toHaveCount(3);
  });

  test('modal shows "Always Active" for required categories', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const alwaysActive = page.locator('.uc-modal .uc-category-required');
    await expect(alwaysActive).toHaveCount(1);
    await expect(alwaysActive).toHaveText('Always Active');
  });

  test('required category toggle is disabled', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const necessaryToggle = page.locator('.uc-modal .uc-category-toggle[data-category="necessary"]');
    await expect(necessaryToggle).toBeDisabled();
  });

  test('non-required category toggles are enabled', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const analyticsToggle = page.locator('.uc-modal .uc-category-toggle[data-category="analytics"]');
    const marketingToggle = page.locator('.uc-modal .uc-category-toggle[data-category="marketing"]');
    await expect(analyticsToggle).toBeEnabled();
    await expect(marketingToggle).toBeEnabled();
  });

  test('clicking a category toggle activates it', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const analyticsToggle = page.locator('.uc-modal .uc-category-toggle[data-category="analytics"]');

    // Should start inactive
    const classesBefore = await analyticsToggle.getAttribute('class');
    expect(classesBefore).not.toContain('uc-active');

    await analyticsToggle.click();

    // Should now be active
    await expect(analyticsToggle).toHaveClass(/uc-active/);
    await expect(analyticsToggle).toHaveAttribute('aria-checked', 'true');
  });

  test('clicking a toggle twice returns it to original state', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const analyticsToggle = page.locator('.uc-modal .uc-category-toggle[data-category="analytics"]');
    await analyticsToggle.click();
    await analyticsToggle.click();

    const classes = await analyticsToggle.getAttribute('class');
    expect(classes).not.toContain('uc-active');
    await expect(analyticsToggle).toHaveAttribute('aria-checked', 'false');
  });

  test('modal close button removes the modal', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();

    await page.locator('.uc-modal .uc-modal-close').click();

    await expect(page.locator('.uc-modal')).toHaveCount(0);
    await expect(page.locator('.uc-modal-overlay')).toHaveCount(0);
  });

  test('clicking overlay closes the modal', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();

    // Click the overlay at top-left corner to avoid hitting the centered modal
    await page.locator('.uc-modal-overlay').click({ position: { x: 5, y: 5 } });

    await expect(page.locator('.uc-modal')).toHaveCount(0);
  });

  test('modal Reject All hides both modal and banner', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    await page.locator('.uc-modal .uc-btn-reject').click();

    await expect(page.locator('.uc-modal')).toHaveCount(0);
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('modal Reject All keeps only required categories', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    // Enable analytics first
    await page.locator('.uc-modal .uc-category-toggle[data-category="analytics"]').click();

    // Then reject all
    await page.locator('.uc-modal .uc-btn-reject').click();

    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.necessary).toBe(true);
    expect(state.categories.analytics).toBe(false);
    expect(state.categories.marketing).toBe(false);
  });

  test('Save Preferences saves toggled state and hides everything', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    // Toggle analytics on
    await page.locator('.uc-modal .uc-category-toggle[data-category="analytics"]').click();

    // Click Save Preferences
    await page.locator('.uc-modal .uc-btn-save').click();

    // Modal and banner should be gone
    await expect(page.locator('.uc-modal')).toHaveCount(0);
    await expect(page.locator('.uc-banner')).toBeHidden();

    // State should reflect the toggle
    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.analytics).toBe(true);
    expect(state.categories.marketing).toBe(false);
  });

  test('modal inherits dark mode class when configured', async ({ page }) => {
    await initBanner(page, { theme: { darkMode: true } });
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toHaveClass(/uc-dark/);
  });

  test('modal inherits RTL direction when configured', async ({ page }) => {
    await initBanner(page, { rtl: true });
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toHaveAttribute('dir', 'rtl');
  });

  test('Save Preferences button text is correct', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal .uc-btn-save')).toHaveText('Save Preferences');
  });

  test('each category displays its description', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    await expect(page.locator('.uc-modal .uc-category-description').first()).toContainText('Essential cookies');
  });
});

// ═══════════════════════════════════════════════════════════
// 4 · Center / Card Position
// ═══════════════════════════════════════════════════════════

test.describe('Center card position', () => {
  test('renders categories inline (no Customise button)', async ({ page }) => {
    await initBanner(page, { position: 'center' });

    // Categories should be visible directly on the card
    const categories = page.locator('.uc-banner .uc-category');
    await expect(categories).toHaveCount(3);

    // No Customise button in card mode
    await expect(page.locator('.uc-btn-customise')).toHaveCount(0);
  });

  test('category toggles work directly in card mode', async ({ page }) => {
    await initBanner(page, { position: 'center' });

    const analyticsToggle = page.locator('.uc-banner .uc-category-toggle[data-category="analytics"]');
    await analyticsToggle.click();

    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.analytics).toBe(true);
  });

  test('clicking overlay hides center banner', async ({ page }) => {
    await initBanner(page, { position: 'center' });
    // Click the overlay at top-left corner to avoid hitting the centered banner
    await page.locator('.uc-banner-overlay').click({ position: { x: 5, y: 5 } });
    await expect(page.locator('.uc-banner')).toBeHidden();
  });
});

// ═══════════════════════════════════════════════════════════
// 5 · Keyboard Navigation & Accessibility
// ═══════════════════════════════════════════════════════════

test.describe('Keyboard navigation', () => {
  test('Escape key hides the banner', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-banner').press('Escape');
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('Escape key closes the modal', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();

    await page.locator('.uc-modal').press('Escape');
    await expect(page.locator('.uc-modal')).toHaveCount(0);
  });

  test('all buttons are keyboard focusable', async ({ page }) => {
    await initBanner(page);

    for (const selector of ['.uc-btn-accept', '.uc-btn-reject', '.uc-btn-customise', '.uc-btn-close']) {
      const tabIndex = await page.locator(`.uc-banner ${selector}`).getAttribute('tabindex');
      expect(tabIndex).toBe('0');
    }
  });

  test('category toggles have role=switch and aria-checked', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const toggles = page.locator('.uc-modal .uc-category-toggle');
    const count = await toggles.count();

    for (let i = 0; i < count; i++) {
      await expect(toggles.nth(i)).toHaveAttribute('role', 'switch');
      const ariaChecked = await toggles.nth(i).getAttribute('aria-checked');
      expect(['true', 'false']).toContain(ariaChecked);
    }
  });
});

// ═══════════════════════════════════════════════════════════
// 6 · Event Callbacks
// ═══════════════════════════════════════════════════════════

test.describe('Event callbacks', () => {
  test('fires "opened" event when banner renders', async ({ page }) => {
    const firedEvents = await page.evaluate(() => {
      const events: string[] = [];
      const cfg = {
        position: 'bar-bottom',
        theme: {
          primaryColor: '#4338ca', backgroundColor: '#ffffff', textColor: '#1e293b',
          borderColor: '#e2e8f0', buttonColor: '#4338ca', buttonTextColor: '#ffffff',
          secondaryButtonColor: '#f1f5f9', secondaryButtonTextColor: '#334155',
          borderRadius: '12px', darkMode: false,
        },
        categories: [
          { id: 'necessary', label: 'Necessary', description: 'Essential.', required: true, enabled: true },
        ],
        translations: {
          title: 'Test', description: 'Test', acceptAll: 'Accept All', rejectAll: 'Reject All',
          savePreferences: 'Save', managePreferences: 'Manage', necessary: 'N', functional: 'F',
          analytics: 'A', marketing: 'M', social_media: 'S', necessary_description: 'D',
          functional_description: 'D', analytics_description: 'D', marketing_description: 'D',
          social_media_description: 'D', privacyPolicy: 'PP', poweredBy: 'PB',
          cookiePreferences: 'CP', readMore: 'RM', close: 'Close', allowAll: 'AA',
          denyAll: 'DA', customise: 'Customise',
        },
        a11y: { keyboardNav: true, focusManagement: false, ariaLabels: true },
      };
      const banner = new (window as any).UniversalCookieConsent.CookieBanner(cfg);
      banner.on('opened', () => events.push('opened'));
      banner.on('accepted', () => events.push('accepted'));
      banner.on('rejected', () => events.push('rejected'));
      banner.on('closed', () => events.push('closed'));
      (window as any).__banner = banner;
      banner.render();
      return events;
    });

    expect(firedEvents).toContain('opened');
  });

  test('fires "accepted" event on Accept All', async ({ page }) => {
    await initBanner(page);
    const events: string[] = [];

    await page.evaluate(() => {
      (window as any).__events = [];
      (window as any).__banner.on('accepted', () => (window as any).__events.push('accepted'));
      (window as any).__banner.on('closed', () => (window as any).__events.push('closed'));
    });

    await page.locator('.uc-btn-accept').click();

    const firedEvents = await page.evaluate(() => (window as any).__events);
    expect(firedEvents).toContain('accepted');
    expect(firedEvents).toContain('closed');
  });

  test('fires "rejected" event on Reject All', async ({ page }) => {
    await initBanner(page);

    await page.evaluate(() => {
      (window as any).__events = [];
      (window as any).__banner.on('rejected', () => (window as any).__events.push('rejected'));
    });

    await page.locator('.uc-banner .uc-btn-reject').click();

    const firedEvents = await page.evaluate(() => (window as any).__events);
    expect(firedEvents).toContain('rejected');
  });
});

// ═══════════════════════════════════════════════════════════
// 7 · Programmatic API
// ═══════════════════════════════════════════════════════════

test.describe('Programmatic API', () => {
  test('show() makes banner visible after hide', async ({ page }) => {
    await initBanner(page);
    await page.evaluate(() => (window as any).__banner.hide());
    await expect(page.locator('.uc-banner')).toBeHidden();

    await page.evaluate(() => (window as any).__banner.show());
    await expect(page.locator('.uc-banner')).toBeVisible();
  });

  test('toggle() alternates visibility', async ({ page }) => {
    await initBanner(page);
    await expect(page.locator('.uc-banner')).toBeVisible();

    await page.evaluate(() => (window as any).__banner.toggle());
    await expect(page.locator('.uc-banner')).toBeHidden();

    await page.evaluate(() => (window as any).__banner.toggle());
    await expect(page.locator('.uc-banner')).toBeVisible();
  });

  test('updateConsent() updates internal state', async ({ page }) => {
    await initBanner(page);
    await page.evaluate(() => {
      (window as any).__banner.updateConsent({ necessary: true, analytics: true, marketing: false });
    });

    const state = await page.evaluate(() => (window as any).__banner.getConsentState());
    expect(state.categories.analytics).toBe(true);
    expect(state.categories.marketing).toBe(false);
  });

  test('destroy() removes banner from DOM', async ({ page }) => {
    await initBanner(page);
    await expect(page.locator('.uc-banner')).toBeVisible();

    await page.evaluate(() => (window as any).__banner.destroy());

    await expect(page.locator('.uc-banner')).toHaveCount(0);
  });

  test('destroy() also removes modal if open', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();

    await page.evaluate(() => (window as any).__banner.destroy());

    await expect(page.locator('.uc-modal')).toHaveCount(0);
    await expect(page.locator('.uc-modal-overlay')).toHaveCount(0);
  });

  test('showModal() can be called programmatically', async ({ page }) => {
    await initBanner(page);
    await page.evaluate(() => (window as any).__banner.showModal());
    await expect(page.locator('.uc-modal')).toBeVisible();
  });

  test('hideModal() removes modal programmatically', async ({ page }) => {
    await initBanner(page);
    await page.evaluate(() => (window as any).__banner.showModal());
    await expect(page.locator('.uc-modal')).toBeVisible();

    await page.evaluate(() => (window as any).__banner.hideModal());
    await expect(page.locator('.uc-modal')).toHaveCount(0);
  });
});

// ═══════════════════════════════════════════════════════════
// 8 · Visual / CSS Checks
// ═══════════════════════════════════════════════════════════

test.describe('Visual and CSS', () => {
  test('bar-bottom banner is fixed to viewport bottom', async ({ page }) => {
    await initBanner(page);
    const banner = page.locator('.uc-banner');
    const position = await banner.evaluate((el) => getComputedStyle(el).position);
    const bottom = await banner.evaluate((el) => getComputedStyle(el).bottom);
    expect(position).toBe('fixed');
    expect(bottom).toBe('0px');
  });

  test('bar-top banner is fixed to viewport top', async ({ page }) => {
    await initBanner(page, { position: 'bar-top' });
    const banner = page.locator('.uc-banner');
    const position = await banner.evaluate((el) => getComputedStyle(el).position);
    const top = await banner.evaluate((el) => getComputedStyle(el).top);
    expect(position).toBe('fixed');
    expect(top).toBe('0px');
  });

  test('modal is centered on screen', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const modal = page.locator('.uc-modal');
    const position = await modal.evaluate((el) => getComputedStyle(el).position);
    expect(position).toBe('fixed');
  });

  test('modal overlay covers the full viewport', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const overlay = page.locator('.uc-modal-overlay');
    const position = await overlay.evaluate((el) => getComputedStyle(el).position);
    expect(position).toBe('fixed');
  });

  test('toggle switches have pill shape', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();

    const toggle = page.locator('.uc-modal .uc-category-toggle').first();
    const borderRadius = await toggle.evaluate((el) => getComputedStyle(el).borderRadius);
    // Pill-style should have large border-radius (14px or 50%)
    expect(parseInt(borderRadius)).toBeGreaterThanOrEqual(14);
  });

  test('CSS variables are scoped to .uc-banner, not :root', async ({ page }) => {
    await initBanner(page);
    // Verify the CSS var is NOT on :root
    const rootVar = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--uc-bg')
    );
    // Should be empty string since vars are scoped to .uc-banner
    expect(rootVar.trim()).toBe('');
  });
});

// ═══════════════════════════════════════════════════════════
// 9 · Custom Translations
// ═══════════════════════════════════════════════════════════

test.describe('Custom translations', () => {
  test('displays custom title and button text', async ({ page }) => {
    await initBanner(page, {
      translations: {
        title: 'Datenschutz',
        acceptAll: 'Alle akzeptieren',
        rejectAll: 'Alle ablehnen',
        customise: 'Anpassen',
      },
    });

    await expect(page.locator('.uc-banner-title')).toHaveText('Datenschutz');
    await expect(page.locator('.uc-btn-accept')).toHaveText('Alle akzeptieren');
    await expect(page.locator('.uc-btn-reject')).toHaveText('Alle ablehnen');
    await expect(page.locator('.uc-btn-customise')).toHaveText('Anpassen');
  });

  test('displays custom modal title', async ({ page }) => {
    await initBanner(page, {
      translations: { cookiePreferences: 'Datenschutzeinstellungen', customise: 'Anpassen' },
    });
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal-title')).toHaveText('Datenschutzeinstellungen');
  });
});

// ═══════════════════════════════════════════════════════════
// 10 · Edge Cases
// ═══════════════════════════════════════════════════════════

test.describe('Edge cases', () => {
  test('double render does not create duplicate banners', async ({ page }) => {
    await initBanner(page);
    // Try to render again
    await page.evaluate(() => (window as any).__banner.render());
    const count = await page.locator('.uc-banner').count();
    expect(count).toBe(1);
  });

  test('opening modal twice does not create duplicates', async ({ page }) => {
    await initBanner(page);
    // Open modal programmatically twice (clicking Customise twice is blocked by overlay)
    await page.evaluate(() => {
      (window as any).__banner.showModal();
      (window as any).__banner.showModal();
    });
    const count = await page.locator('.uc-modal').count();
    expect(count).toBe(1);
  });

  test('hide() also cleans up an open modal', async ({ page }) => {
    await initBanner(page);
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();

    await page.evaluate(() => (window as any).__banner.hide());

    await expect(page.locator('.uc-modal')).toHaveCount(0);
    await expect(page.locator('.uc-banner')).toBeHidden();
  });

  test('banner with no categories still renders', async ({ page }) => {
    await initBanner(page, { categories: [] });
    await expect(page.locator('.uc-banner')).toBeVisible();
  });

  test('modal with no categories shows empty body', async ({ page }) => {
    await initBanner(page, { categories: [] });
    await page.locator('.uc-btn-customise').click();
    await expect(page.locator('.uc-modal')).toBeVisible();
    const categories = page.locator('.uc-modal .uc-category');
    await expect(categories).toHaveCount(0);
  });
});
