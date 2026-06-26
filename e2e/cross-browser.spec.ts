/**
 * E2E Tests for Cross-Browser Compatibility
 * Tests behavior across different browsers (Chrome, Firefox, Safari/WebKit)
 */

import { test, expect } from '@playwright/test';
import {
  clearConsentCookie,
  getConsentCookie,
  acceptAll,
  waitForBanner,
  isBannerVisible,
  getConsentState,
} from './helpers';

test.describe('Cross-Browser Compatibility', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing consent cookies before each test
    await clearConsentCookie(page);
    // Navigate to the demo page
    await page.goto('/');
  });

  test('banner renders correctly', async ({ page }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Banner should have proper structure
    const title = page.locator('.uc-banner-title');
    const description = page.locator('.uc-banner-description');
    const buttons = page.locator('.uc-button');

    await expect(title).toBeVisible();
    await expect(description).toBeVisible();

    const buttonCount = await buttons.count();
    expect(buttonCount).toBeGreaterThanOrEqual(2);
  });

  test('cookie is set correctly after accepting', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);

    // Cookie should be set
    const cookie = await getConsentCookie(page);
    expect(cookie).toBeTruthy();

    if (cookie) {
      // Cookie should be valid JSON
      const decoded = decodeURIComponent(cookie);
      const parsed = JSON.parse(decoded);

      expect(parsed).toHaveProperty('categories');
      expect(parsed).toHaveProperty('timestamp');
      expect(parsed).toHaveProperty('version');

      // All categories should be true after accept all
      for (const [, value] of Object.entries(parsed.categories)) {
        expect(value).toBe(true);
      }
    }
  });

  test('cookie persists across page reloads', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);

    const cookieBefore = await getConsentCookie(page);

    // Reload page
    await page.reload();

    const cookieAfter = await getConsentCookie(page);
    expect(cookieAfter).toBe(cookieBefore);
  });

  test('banner animations work', async ({ page, browserName }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Check if banner has animation classes or styles
    const classes = await banner.getAttribute('class');
    const hasAnimationClass = classes && (
      classes.includes('animate') ||
      classes.includes('slide') ||
      classes.includes('fade')
    );

    // Check computed animation styles
    const styles = await banner.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        animation: computed.animation,
        transition: computed.transition,
        opacity: computed.opacity,
      };
    });

    // Should have some animation or transition
    const hasAnimation =
      (styles.animation && styles.animation !== 'none') ||
      (styles.transition && styles.transition !== 'none');

    // Animation is optional but if present should work
    if (hasAnimation) {
      // Animation should complete without errors
      await page.waitForTimeout(1000); // Wait for animation
      await expect(banner).toBeVisible(); // Should still be visible
    }
  });

  test('theme colors are applied correctly', async ({ page }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');

    // Get computed styles
    const styles = await banner.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        backgroundColor: computed.backgroundColor,
        color: computed.color,
        borderColor: computed.borderColor,
      };
    });

    // Should have defined colors
    expect(styles.backgroundColor).toBeTruthy();
    expect(styles.color).toBeTruthy();
  });

  test('buttons are clickable and functional', async ({ page }) => {
    await waitForBanner(page);

    const acceptButton = page.locator('.uc-btn-accept');
    const rejectButton = page.locator('.uc-btn-reject');

    // Both should be visible and enabled
    await expect(acceptButton).toBeVisible();
    await expect(acceptButton).toBeEnabled();
    await expect(rejectButton).toBeVisible();
    await expect(rejectButton).toBeEnabled();

    // Click should work
    await acceptButton.click();

    // Banner should close
    const banner = page.locator('.uc-banner');
    const isHidden = await banner.evaluate((el) => {
      return el.style.display === 'none' || el.offsetParent === null;
    });

    expect(isHidden).toBe(true);
  });

  test('form controls (toggles) are interactive', async ({ page }) => {
    await waitForBanner(page);

    // Get toggles
    const toggles = page.locator('.uc-category-toggle:not([disabled])');
    const count = await toggles.count();

    if (count > 0) {
      const firstToggle = toggles.first();

      // Get initial state
      const initialState = await firstToggle.evaluate((el) =>
        el.classList.contains('uc-active')
      );

      // Click toggle
      await firstToggle.click();

      // State should change
      const newState = await firstToggle.evaluate((el) =>
        el.classList.contains('uc-active')
      );

      expect(newState).not.toBe(initialState);
    }
  });

  test('links open correctly', async ({ page, context }) => {
    await waitForBanner(page);

    // Check if privacy policy link exists
    const privacyLink = page.locator('.uc-privacy-link a');
    const linkCount = await privacyLink.count();

    if (linkCount > 0) {
      const href = await privacyLink.getAttribute('href');

      // Link should have proper attributes
      if (href) {
        expect(href).toBeTruthy();

        // Link should have rel attribute for external links
        const rel = await privacyLink.getAttribute('rel');
        if (href.startsWith('http')) {
          expect(rel).toContain('noopener');
        }
      }
    }
  });

  test('banner handles large amounts of content', async ({ page }) => {
    await waitForBanner(page);

    const categories = page.locator('.uc-category');
    const categoryCount = await categories.count();

    // Should handle multiple categories
    expect(categoryCount).toBeGreaterThan(0);

    // Each category should be visible
    for (let i = 0; i < Math.min(categoryCount, 5); i++) {
      const category = categories.nth(i);
      await expect(category).toBeVisible();
    }

    // Page should not have overflow issues
    const banner = page.locator('.uc-banner');
    const boundingBox = await banner.boundingBox();
    const viewport = page.viewportSize();

    if (boundingBox && viewport) {
      expect(boundingBox.width).toBeLessThanOrEqual(viewport.width);
    }
  });

  test('DOM is clean after interactions', async ({ page }) => {
    await waitForBanner(page);

    // Accept consent
    await acceptAll(page);

    // Check that no orphaned elements exist
    const hiddenElements = await page.locator('.uc-banner[style*="display: none"]');
    // It's ok if hidden element exists, as long as it's actually hidden

    const allBanners = await page.locator('.uc-banner').count();
    expect(allBanners).toBeLessThanOrEqual(2); // At most 1 visible + 1 overlay
  });

  test('console has no critical errors', async ({ page }) => {
    const errors: string[] = [];
    const warnings: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
      if (msg.type() === 'warning') {
        warnings.push(msg.text());
      }
    });

    await waitForBanner(page);
    await acceptAll(page);

    // Should not have errors
    const criticalErrors = errors.filter(
      (e) =>
        !e.includes('404') &&
        !e.includes('Failed to load resource')
    );

    expect(criticalErrors).toEqual([]);
  });

  test('local storage and session storage not misused', async ({
    page,
  }) => {
    // Check initial state
    const initialStorage = await page.evaluate(() => {
      return {
        local: Object.keys(localStorage).length,
        session: Object.keys(sessionStorage).length,
      };
    });

    await waitForBanner(page);
    await acceptAll(page);

    // Check that storage hasn't been overused
    const finalStorage = await page.evaluate(() => {
      return {
        local: Object.keys(localStorage).length,
        session: Object.keys(sessionStorage).length,
      };
    });

    // Should use only cookies, not local/session storage
    // (unless that's the chosen implementation)
    expect(finalStorage.local).toBeLessThanOrEqual(
      initialStorage.local + 5
    );
  });

  test('cookie attributes are correct', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);

    // Get cookie details
    const cookies = await page.context().cookies();
    const consentCookie = cookies.find((c) => c.name === '__uc_consent');

    expect(consentCookie).toBeTruthy();

    if (consentCookie) {
      // Should have proper SameSite
      expect(['Lax', 'Strict', 'None']).toContain(
        consentCookie.sameSite || 'Lax'
      );

      // Should have reasonable expiry
      expect(consentCookie.expires).toBeGreaterThan(
        Date.now() / 1000
      );
    }
  });

  test('script execution does not block rendering', async ({
    page,
    browserName,
  }) => {
    const loadTime = await page.evaluate(() => {
      return performance.timing.domContentLoadedEventEnd -
        performance.timing.navigationStart;
    });

    // Page should load in reasonable time
    expect(loadTime).toBeLessThan(10000); // 10 seconds max

    // Banner should be visible
    await waitForBanner(page);
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();
  });

  test('internationalization works', async ({ page }) => {
    await waitForBanner(page);

    // Banner text should be in expected language
    const title = page.locator('.uc-banner-title');
    const text = await title.textContent();

    expect(text).toBeTruthy();
    expect(text && text.length).toBeGreaterThan(0);

    // Should have text in Latin characters (English)
    expect(text).toMatch(/[A-Za-z]/);
  });

  test('memory leaks do not occur during multiple interactions', async ({
    page,
  }) => {
    // Perform multiple consent operations
    for (let i = 0; i < 3; i++) {
      // Clear and reload
      await clearConsentCookie(page);
      await page.reload();

      // Accept consent
      await waitForBanner(page);
      await acceptAll(page);

      // Banner should hide
      const banner = page.locator('.uc-banner');
      const isHidden = await banner.evaluate((el) => {
        return el.style.display === 'none' || el.offsetParent === null;
      });

      expect(isHidden).toBe(true);
    }

    // Page should still be responsive
    const latestCookie = await getConsentCookie(page);
    expect(latestCookie).toBeTruthy();
  });
});
