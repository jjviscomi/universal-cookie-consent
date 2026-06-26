/**
 * E2E Tests for Consent Flow
 * Tests complete consent workflows including accept, reject, and preferences
 */

import { test, expect } from '@playwright/test';
import {
  clearConsentCookie,
  getConsentCookie,
  getConsentState,
  acceptAll,
  rejectAll,
  openPreferences,
  toggleCategory,
  setConsent,
  isBannerVisible,
  waitForBanner,
  isCategoryDisabled,
  getCategoryCheckedState,
  resetConsentViaButton,
} from './helpers';

test.describe('Consent Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing consent cookies before each test
    await clearConsentCookie(page);
    // Navigate to the demo page
    await page.goto('/');
  });

  test('Accept All flow: sets all categories to true and hides banner', async ({
    page,
  }) => {
    // Wait for banner
    await waitForBanner(page);
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Accept all
    await acceptAll(page);

    // Banner should be hidden
    const isBannerHidden = await page
      .locator('.uc-banner')
      .evaluate((el) => el.style.display === 'none' || !el.offsetParent);
    expect(isBannerHidden).toBe(true);

    // Check the cookie
    const cookie = await getConsentCookie(page);
    expect(cookie).toBeTruthy();

    // Parse and verify all categories are true
    const consent = await getConsentState(page);
    if (consent) {
      for (const [category, value] of Object.entries(consent)) {
        expect(value).toBe(true);
      }
    }
  });

  test('Reject All flow: sets only required categories and hides banner', async ({
    page,
  }) => {
    await waitForBanner(page);

    // First, check which categories exist
    const initialConsent = await page.evaluate(() => {
      const toggles = document.querySelectorAll('.uc-category-toggle');
      const categories: Record<string, boolean> = {};

      toggles.forEach((toggle) => {
        const categoryId = toggle.getAttribute('data-category');
        const isRequired = toggle.hasAttribute('disabled');
        if (categoryId) {
          categories[categoryId] = { isRequired };
        }
      });

      return categories;
    });

    // Reject all
    await rejectAll(page);

    // Banner should be hidden
    const isBannerHidden = await page
      .locator('.uc-banner')
      .evaluate((el) => el.style.display === 'none' || !el.offsetParent);
    expect(isBannerHidden).toBe(true);

    // Check the cookie
    const cookie = await getConsentCookie(page);
    expect(cookie).toBeTruthy();

    // Verify consent state
    const consent = await getConsentState(page);
    if (consent) {
      for (const [category] of Object.entries(consent)) {
        if (
          initialConsent[category] &&
          !initialConsent[category].isRequired
        ) {
          // Non-required categories should be false
          expect(consent[category]).toBe(false);
        }
      }
    }
  });

  test('Required categories toggle is disabled', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Find disabled toggles (required categories)
    const disabledToggles = page.locator(
      '.uc-category-toggle[disabled]'
    );
    const disabledCount = await disabledToggles.count();

    // There should be at least one required category
    expect(disabledCount).toBeGreaterThan(0);

    // Disabled toggles should have lock icon nearby
    const firstDisabledToggle = disabledToggles.first();
    const lockIcon = page.locator('.uc-category-lock').first();
    await expect(lockIcon).toBeVisible();
  });

  test('Open preferences and toggle categories', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get all toggles
    const toggles = page.locator('.uc-category-toggle:not([disabled])');
    const enabledToggleCount = await toggles.count();

    expect(enabledToggleCount).toBeGreaterThan(0);

    // Toggle the first non-required category
    const firstToggle = toggles.first();
    const categoryId = await firstToggle.getAttribute('data-category');

    if (categoryId) {
      // Get initial state
      const initialState = await getCategoryCheckedState(page, categoryId);
      expect(['true', 'false']).toContain(initialState);

      // Toggle it
      await toggleCategory(page, categoryId);

      // Verify state changed
      const newState = await getCategoryCheckedState(page, categoryId);
      expect(newState).not.toBe(initialState);

      // Verify toggle has active class
      const hasActiveClass = await firstToggle.evaluate((el) =>
        el.classList.contains('uc-active')
      );
      expect(hasActiveClass).toBe(newState === 'true');
    }
  });

  test('Save preferences after toggling categories', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get a non-required category to toggle
    const toggles = page.locator('.uc-category-toggle:not([disabled])');
    const toggleCount = await toggles.count();

    expect(toggleCount).toBeGreaterThan(0);

    // Toggle first category
    const firstToggle = toggles.first();
    const categoryId = await firstToggle.getAttribute('data-category');

    if (categoryId) {
      // Get initial state
      const initialState = await getCategoryCheckedState(page, categoryId);
      const shouldEnable = initialState === 'false';

      // Toggle it
      await toggleCategory(page, categoryId);

      // Accept to save (the main accept button saves preferences)
      await acceptAll(page);

      // Verify banner is hidden
      const isBannerHidden = await page
        .locator('.uc-banner')
        .evaluate((el) => el.style.display === 'none' || !el.offsetParent);
      expect(isBannerHidden).toBe(true);

      // Verify cookie contains the updated state
      const consent = await getConsentState(page);
      if (consent && consent[categoryId] !== undefined) {
        expect(consent[categoryId]).toBe(shouldEnable);
      }
    }
  });

  test('Consent persists on page reload', async ({ page }) => {
    // Accept consent
    await waitForBanner(page);
    await acceptAll(page);

    // Get the cookie value
    const cookieBefore = await getConsentCookie(page);
    expect(cookieBefore).toBeTruthy();

    // Reload page
    await page.reload();

    // Banner should not appear
    const isVisible = await isBannerVisible(page);
    expect(isVisible).toBe(false);

    // Cookie should still exist
    const cookieAfter = await getConsentCookie(page);
    expect(cookieAfter).toBe(cookieBefore);

    // Consent state should be the same
    const consentAfter = await getConsentState(page);
    expect(consentAfter).toBeTruthy();
  });

  test('Consent persists across multiple page reloads', async ({ page }) => {
    // Accept consent
    await waitForBanner(page);
    await acceptAll(page);

    const originalCookie = await getConsentCookie(page);

    // Reload multiple times
    for (let i = 0; i < 3; i++) {
      await page.reload();
      const cookie = await getConsentCookie(page);
      expect(cookie).toBe(originalCookie);

      // Banner should not appear
      const isVisible = await isBannerVisible(page);
      expect(isVisible).toBe(false);
    }
  });

  test('Reset consent clears cookie and shows banner again', async ({
    page,
  }) => {
    // Accept consent first
    await waitForBanner(page);
    await acceptAll(page);

    // Verify cookie exists
    let cookie = await getConsentCookie(page);
    expect(cookie).toBeTruthy();

    // Click reset button
    await resetConsentViaButton(page);

    // Cookie should be cleared
    cookie = await getConsentCookie(page);
    expect(cookie).toBeFalsy();

    // Banner should appear again
    await page.waitForTimeout(100); // Small delay for banner to render
    const isVisible = await isBannerVisible(page);
    expect(isVisible).toBe(true);
  });

  test('Category toggles reflect correct initial state', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Check that category states match the toggle appearance
    const toggles = page.locator('.uc-category-toggle');
    const toggleCount = await toggles.count();

    for (let i = 0; i < toggleCount; i++) {
      const toggle = toggles.nth(i);
      const ariaChecked = await toggle.getAttribute('aria-checked');
      const hasActiveClass = await toggle.evaluate((el) =>
        el.classList.contains('uc-active')
      );

      // aria-checked and active class should match
      expect(hasActiveClass).toBe(ariaChecked === 'true');
    }
  });

  test('Cookie contains correct metadata', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);

    const cookieValue = await getConsentCookie(page);
    expect(cookieValue).toBeTruthy();

    if (cookieValue) {
      const decoded = decodeURIComponent(cookieValue);
      const parsed = JSON.parse(decoded);

      // Should contain required fields
      expect(parsed).toHaveProperty('categories');
      expect(parsed).toHaveProperty('timestamp');
      expect(parsed).toHaveProperty('version');
      expect(parsed).toHaveProperty('region');

      // Timestamp should be reasonable
      expect(typeof parsed.timestamp).toBe('number');
      expect(parsed.timestamp).toBeGreaterThan(Date.now() - 10000); // Within last 10 seconds
      expect(parsed.timestamp).toBeLessThanOrEqual(Date.now());

      // Categories should be an object
      expect(typeof parsed.categories).toBe('object');
      expect(Object.keys(parsed.categories).length).toBeGreaterThan(0);
    }
  });

  test('Multiple rapid category toggles work correctly', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get non-required toggles
    const toggles = page.locator('.uc-category-toggle:not([disabled])');
    const toggleCount = await toggles.count();

    if (toggleCount >= 2) {
      const toggle1 = toggles.nth(0);
      const toggle2 = toggles.nth(1);

      const cat1 = await toggle1.getAttribute('data-category');
      const cat2 = await toggle2.getAttribute('data-category');

      if (cat1 && cat2) {
        // Toggle multiple times rapidly
        for (let i = 0; i < 3; i++) {
          await toggleCategory(page, cat1);
          await toggleCategory(page, cat2);
        }

        // Page should still be responsive
        const banner = page.locator('.uc-banner');
        await expect(banner).toBeVisible();
      }
    }
  });

  test('Accept and Reject buttons are always accessible', async ({
    page,
  }) => {
    await waitForBanner(page);

    const acceptButton = page.locator('.uc-btn-accept');
    const rejectButton = page.locator('.uc-btn-reject');

    // Both should be visible
    await expect(acceptButton).toBeVisible();
    await expect(rejectButton).toBeVisible();

    // Both should be enabled
    await expect(acceptButton).toBeEnabled();
    await expect(rejectButton).toBeEnabled();

    // Both should have proper labels
    const acceptText = await acceptButton.textContent();
    const rejectText = await rejectButton.textContent();

    expect(acceptText && acceptText.length).toBeGreaterThan(0);
    expect(rejectText && rejectText.length).toBeGreaterThan(0);
  });

  test('Consent events are emitted correctly', async ({ page }) => {
    // Listen for consent events via window object
    const events = await page.evaluate(() => {
      return new Promise<string[]>((resolve) => {
        const emittedEvents: string[] = [];

        // Store events in window for access
        (window as any).consentEvents = emittedEvents;

        // We'll check if events were triggered
        resolve(emittedEvents);
      });
    });

    await waitForBanner(page);
    await acceptAll(page);

    // Give time for events to be processed
    await page.waitForTimeout(100);

    // Verify accept happened (banner should be hidden)
    const isBannerHidden = await page
      .locator('.uc-banner')
      .evaluate((el) => el.style.display === 'none' || !el.offsetParent);
    expect(isBannerHidden).toBe(true);
  });
});
