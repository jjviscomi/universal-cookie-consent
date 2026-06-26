/**
 * E2E Tests for Banner Display
 * Tests banner visibility, layout, and rendering
 */

import { test, expect } from '@playwright/test';
import {
  clearConsentCookie,
  getConsentCookie,
  acceptAll,
  isBannerVisible,
  waitForBanner,
} from './helpers';

test.describe('Banner Display', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing consent cookies before each test
    await clearConsentCookie(page);
    // Navigate to the demo page
    await page.goto('/');
  });

  test('should display banner on page load when no consent cookie exists', async ({
    page,
  }) => {
    // Wait for the banner to appear
    await waitForBanner(page);

    // Verify banner is visible
    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Verify banner has correct role attributes for accessibility
    await expect(banner).toHaveAttribute('role', 'dialog');
    await expect(banner).toHaveAttribute('aria-modal', 'true');
  });

  test('should NOT display banner if consent cookie exists', async ({ page }) => {
    // First, accept consent
    await waitForBanner(page);
    await acceptAll(page);

    // Verify cookie exists
    const cookie = await getConsentCookie(page);
    expect(cookie).toBeTruthy();

    // Reload the page
    await page.reload();

    // Banner should not be visible
    const isVisible = await isBannerVisible(page);
    expect(isVisible).toBe(false);
  });

  test('should position banner at bottom by default', async ({ page }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toHaveClass(/uc-bottom/);

    // Check that banner is indeed at the bottom of the viewport
    const boundingBox = await banner.boundingBox();
    expect(boundingBox).toBeTruthy();
    if (boundingBox) {
      // Bottom position should be near the bottom of the viewport
      const viewportSize = page.viewportSize();
      if (viewportSize) {
        expect(boundingBox.y + boundingBox.height).toBeGreaterThan(
          viewportSize.height * 0.7
        );
      }
    }
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('/');
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Verify banner content is still accessible
    const title = page.locator('.uc-banner-title');
    await expect(title).toBeVisible();

    const buttons = page.locator('.uc-button-group button');
    const buttonCount = await buttons.count();
    expect(buttonCount).toBeGreaterThan(0);

    // Check that content fits within viewport
    const boundingBox = await banner.boundingBox();
    if (boundingBox && page.viewportSize()) {
      expect(boundingBox.width).toBeLessThanOrEqual(
        page.viewportSize()!.width
      );
    }
  });

  test('should be responsive on tablet viewport', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    await page.goto('/');
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toBeVisible();

    // Banner should be readable on tablet
    const title = page.locator('.uc-banner-title');
    const fontSize = await title.evaluate((el) => {
      return window.getComputedStyle(el).fontSize;
    });

    // Font size should be reasonable (not too small)
    expect(parseInt(fontSize)).toBeGreaterThan(12);
  });

  test('should contain banner title', async ({ page }) => {
    await waitForBanner(page);

    const title = page.locator('.uc-banner-title');
    await expect(title).toBeVisible();
    await expect(title).toContainText('Cookie Consent');
  });

  test('should contain banner description', async ({ page }) => {
    await waitForBanner(page);

    const description = page.locator('.uc-banner-description');
    await expect(description).toBeVisible();
    // Description text length should be reasonable
    const text = await description.textContent();
    expect(text && text.length).toBeGreaterThan(10);
  });

  test('should contain Accept All button', async ({ page }) => {
    await waitForBanner(page);

    const acceptButton = page.locator('.uc-btn-accept');
    await expect(acceptButton).toBeVisible();
    await expect(acceptButton).toContainText(/Accept|Allow/i);
  });

  test('should contain Reject All button', async ({ page }) => {
    await waitForBanner(page);

    const rejectButton = page.locator('.uc-btn-reject');
    await expect(rejectButton).toBeVisible();
    await expect(rejectButton).toContainText(/Reject|Deny/i);
  });

  test('should display categories section', async ({ page }) => {
    await waitForBanner(page);

    const categoriesSection = page.locator('.uc-categories');
    await expect(categoriesSection).toBeVisible();

    // Should have at least one category
    const categories = page.locator('.uc-category');
    const categoryCount = await categories.count();
    expect(categoryCount).toBeGreaterThan(0);
  });

  test('should display category labels and descriptions', async ({ page }) => {
    await waitForBanner(page);

    const categoryLabels = page.locator('.uc-category-title');
    const categoryCount = await categoryLabels.count();

    expect(categoryCount).toBeGreaterThan(0);

    // Check each category has text
    for (let i = 0; i < categoryCount; i++) {
      const label = categoryLabels.nth(i);
      const text = await label.textContent();
      expect(text && text.length).toBeGreaterThan(0);
    }
  });

  test('should display category toggles', async ({ page }) => {
    await waitForBanner(page);

    const toggles = page.locator('.uc-category-toggle');
    const toggleCount = await toggles.count();

    expect(toggleCount).toBeGreaterThan(0);

    // Each toggle should have switch role and aria-checked
    for (let i = 0; i < toggleCount; i++) {
      const toggle = toggles.nth(i);
      await expect(toggle).toHaveAttribute('role', 'switch');
      const ariaChecked = await toggle.getAttribute('aria-checked');
      expect(['true', 'false']).toContain(ariaChecked);
    }
  });

  test('should have overlay blocking page interaction when centered', async ({
    page,
    browserName,
  }) => {
    // This test checks if an overlay exists and blocks interaction
    // The exact behavior depends on configuration
    await waitForBanner(page);

    // Try to interact with page content
    const header = page.locator('header');

    // Check if overlay exists
    const overlay = page.locator('.uc-banner-overlay');
    const overlayExists = await overlay.count() > 0;

    if (overlayExists) {
      // If overlay exists, it should be visible and modal
      await expect(overlay).toBeVisible();

      // Banner should be visible on top of overlay
      const banner = page.locator('.uc-banner');
      const bannerZIndex = await banner.evaluate((el) => {
        return window.getComputedStyle(el).zIndex;
      });

      const overlayZIndex = await overlay.evaluate((el) => {
        return window.getComputedStyle(el).zIndex;
      });

      // Banner should have higher z-index than overlay
      if (bannerZIndex !== 'auto' && overlayZIndex !== 'auto') {
        expect(parseInt(bannerZIndex)).toBeGreaterThan(
          parseInt(overlayZIndex)
        );
      }
    }
  });

  test('should have correct button styling', async ({ page }) => {
    await waitForBanner(page);

    const acceptButton = page.locator('.uc-btn-accept');
    const rejectButton = page.locator('.uc-btn-reject');

    await expect(acceptButton).toBeVisible();
    await expect(rejectButton).toBeVisible();

    // Buttons should have classes indicating their role
    await expect(acceptButton).toHaveClass(/uc-button-primary/);
    await expect(rejectButton).toHaveClass(/uc-button-secondary/);
  });

  test('should have proper semantic HTML structure', async ({ page }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');
    await expect(banner).toHaveAttribute('role', 'dialog');

    // Should have a heading
    const heading = page.locator('.uc-banner h1, .uc-banner-title');
    await expect(heading).toBeVisible();

    // Should have buttons
    const buttons = page.locator('.uc-banner button');
    const buttonCount = await buttons.count();
    expect(buttonCount).toBeGreaterThanOrEqual(2);
  });

  test('banner should be displayed without JavaScript errors', async ({
    page,
  }) => {
    const errors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/');
    await waitForBanner(page);

    // Should not have console errors
    expect(errors).toEqual([]);
  });
});
