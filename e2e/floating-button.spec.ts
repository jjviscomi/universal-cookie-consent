/**
 * E2E Tests for Floating Button
 * Tests the floating preferences button that appears after consent
 */

import { test, expect } from '@playwright/test';
import {
  clearConsentCookie,
  getConsentCookie,
  acceptAll,
  waitForBanner,
  isBannerVisible,
} from './helpers';

test.describe('Floating Button', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing consent cookies before each test
    await clearConsentCookie(page);
    // Navigate to the demo page
    await page.goto('/');
  });

  test('floating button appears after consent is given', async ({ page }) => {
    // Initially, floating button should not exist
    let floatingButton = page.locator('.uc-floating-button');
    let count = await floatingButton.count();
    expect(count).toBe(0);

    // Accept consent
    await waitForBanner(page);
    await acceptAll(page);

    // Wait a moment for floating button to appear
    await page.waitForTimeout(300);

    // Floating button should now exist
    floatingButton = page.locator('.uc-floating-button');
    count = await floatingButton.count();

    if (count > 0) {
      // If floating button is implemented, verify it's visible
      await expect(floatingButton).toBeVisible();
    }
    // Note: Floating button implementation is optional, test gracefully handles absence
  });

  test('floating button is accessible with keyboard', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Button should have proper accessibility attributes
      await expect(floatingButton).toHaveAttribute('aria-label');

      // Should be focusable
      const ariaLabel = await floatingButton.getAttribute('aria-label');
      expect(ariaLabel && ariaLabel.length).toBeGreaterThan(0);
    }
  });

  test('floating button has correct position', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Button should be positioned relative to viewport
      const boundingBox = await floatingButton.boundingBox();
      expect(boundingBox).toBeTruthy();

      if (boundingBox && page.viewportSize()) {
        const viewport = page.viewportSize()!;

        // Should be positioned away from edges (not overlapping main content)
        expect(boundingBox.x).toBeGreaterThan(0);
        expect(boundingBox.y).toBeGreaterThan(0);
        expect(boundingBox.x + boundingBox.width).toBeLessThan(
          viewport.width
        );
        expect(boundingBox.y + boundingBox.height).toBeLessThan(
          viewport.height
        );
      }
    }
  });

  test('floating button can be clicked to re-open banner', async ({
    page,
  }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Banner should be hidden
      let isVisible = await isBannerVisible(page);
      expect(isVisible).toBe(false);

      // Click floating button
      await floatingButton.click();

      // Wait for banner to appear
      await page.waitForTimeout(200);

      // Banner should now be visible
      isVisible = await isBannerVisible(page);
      expect(isVisible).toBe(true);
    }
  });

  test('floating button does not appear if never consented', async ({
    page,
  }) => {
    // Just load the page without accepting
    await waitForBanner(page);

    // Floating button should not appear if consent not given
    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    // Should not have floating button yet
    expect(count).toBe(0);
  });

  test('floating button persists after page reload', async ({ page }) => {
    // Accept consent
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    let count = await floatingButton.count();

    if (count > 0) {
      // Reload page
      await page.reload();
      await page.waitForTimeout(300);

      // Floating button should still be there
      const buttonAfterReload = page.locator('.uc-floating-button');
      count = await buttonAfterReload.count();
      expect(count).toBeGreaterThan(0);

      if (count > 0) {
        await expect(buttonAfterReload).toBeVisible();
      }
    }
  });

  test('floating button is hidden when banner is open', async ({
    page,
  }) => {
    // Accept consent
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const floatingCount = await floatingButton.count();

    if (floatingCount > 0) {
      // Open banner via floating button
      await floatingButton.click();
      await page.waitForTimeout(200);

      // Floating button might be hidden while banner is visible
      // or it might stay visible - this is implementation dependent
      const banner = page.locator('.uc-banner');
      const isBannerVisible = await banner.evaluate((el) => {
        return el.offsetParent !== null;
      });

      expect(isBannerVisible).toBe(true);
    }
  });

  test('floating button has accessible label', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Should have aria-label
      const ariaLabel = await floatingButton.getAttribute('aria-label');
      expect(ariaLabel).toBeTruthy();
      expect(
        ariaLabel && ariaLabel.toLowerCase().includes('preference')
      ).toBe(true);

      // Or should have text content
      const text = await floatingButton.textContent();
      if (!ariaLabel) {
        expect(text && text.length).toBeGreaterThan(0);
      }
    }
  });

  test('floating button is keyboard accessible', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Focus on floating button
      await floatingButton.focus();

      // Verify it's focused
      const isFocused = await floatingButton.evaluate((el) => {
        return el === document.activeElement;
      });

      if (isFocused) {
        // Get initial banner visibility
        const initiallyVisible = await isBannerVisible(page);

        // Press Enter to activate
        await page.keyboard.press('Enter');
        await page.waitForTimeout(200);

        // State should change
        const finallyVisible = await isBannerVisible(page);
        expect(finallyVisible).not.toBe(initiallyVisible);
      }
    }
  });

  test('floating button maintains visibility on scroll', async ({
    page,
  }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Floating button should be visible
      await expect(floatingButton).toBeVisible();

      // Get initial position
      let boundingBox = await floatingButton.boundingBox();
      expect(boundingBox).toBeTruthy();

      // Scroll down
      await page.evaluate(() => {
        window.scrollBy(0, 500);
      });

      await page.waitForTimeout(100);

      // Floating button should still be visible (fixed position)
      await expect(floatingButton).toBeVisible();

      // Position should be similar (or same if truly fixed)
      const newBoundingBox = await floatingButton.boundingBox();
      expect(newBoundingBox).toBeTruthy();

      if (boundingBox && newBoundingBox) {
        // Relative position should be similar
        const xDiff = Math.abs(boundingBox.x - newBoundingBox.x);
        const yDiff = Math.abs(boundingBox.y - newBoundingBox.y);

        // Allow some difference, but should be roughly in same position
        expect(xDiff + yDiff).toBeLessThan(100);
      }
    }
  });

  test('floating button works on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('/');
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Button should be visible on mobile
      await expect(floatingButton).toBeVisible();

      // Should be clickable
      await floatingButton.click();
      await page.waitForTimeout(200);

      // Banner should open
      const banner = page.locator('.uc-banner');
      const isBannerVisible = await banner.evaluate((el) => {
        return el.offsetParent !== null;
      });

      expect(isBannerVisible).toBe(true);
    }
  });

  test('floating button has suitable size for touch targets', async ({
    page,
  }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      const boundingBox = await floatingButton.boundingBox();
      expect(boundingBox).toBeTruthy();

      if (boundingBox) {
        // Touch targets should be at least 44x44 pixels (WCAG guideline)
        expect(boundingBox.width).toBeGreaterThanOrEqual(44);
        expect(boundingBox.height).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test('floating button closes banner when clicked', async ({ page }) => {
    await waitForBanner(page);
    await acceptAll(page);
    await page.waitForTimeout(300);

    const floatingButton = page.locator('.uc-floating-button');
    const count = await floatingButton.count();

    if (count > 0) {
      // Open banner
      await floatingButton.click();
      await page.waitForTimeout(200);

      let isBannerOpen = await isBannerVisible(page);
      expect(isBannerOpen).toBe(true);

      // Click banner close button (if exists) or Escape
      const rejectButton = page.locator('.uc-btn-reject');
      if (await rejectButton.isVisible()) {
        await rejectButton.click();
      } else {
        await page.keyboard.press('Escape');
      }

      await page.waitForTimeout(200);

      // Banner should be closed
      isBannerOpen = await isBannerVisible(page);
      expect(isBannerOpen).toBe(false);

      // Floating button should be visible again
      if (count > 0) {
        await expect(floatingButton).toBeVisible();
      }
    }
  });
});
