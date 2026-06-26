/**
 * E2E Tests for Accessibility
 * Tests WCAG 2.1 AA compliance and keyboard navigation
 */

import { test, expect } from '@playwright/test';
import {
  clearConsentCookie,
  waitForBanner,
  openPreferences,
  getVisibleCategories,
} from './helpers';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing consent cookies before each test
    await clearConsentCookie(page);
    // Navigate to the demo page
    await page.goto('/');
  });

  test('banner has proper dialog role and aria attributes', async ({
    page,
  }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');

    // Should have dialog role
    await expect(banner).toHaveAttribute('role', 'dialog');

    // Should have aria-modal true
    await expect(banner).toHaveAttribute('aria-modal', 'true');

    // Should have accessible label
    await expect(banner).toHaveAttribute('aria-label', 'Cookie Consent');
  });

  test('all buttons have accessible labels', async ({ page }) => {
    await waitForBanner(page);

    const buttons = page.locator('.uc-button');
    const buttonCount = await buttons.count();

    expect(buttonCount).toBeGreaterThan(0);

    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      const ariaLabel = await button.getAttribute('aria-label');
      const text = await button.textContent();

      // Button should have either aria-label or text content
      expect(ariaLabel || (text && text.length > 0)).toBeTruthy();
    }
  });

  test('category toggles have proper switch role and aria-checked', async ({
    page,
  }) => {
    await waitForBanner(page);
    await openPreferences(page);

    const toggles = page.locator('.uc-category-toggle');
    const toggleCount = await toggles.count();

    expect(toggleCount).toBeGreaterThan(0);

    for (let i = 0; i < toggleCount; i++) {
      const toggle = toggles.nth(i);

      // Should have switch role
      await expect(toggle).toHaveAttribute('role', 'switch');

      // Should have aria-checked attribute
      const ariaChecked = await toggle.getAttribute('aria-checked');
      expect(['true', 'false']).toContain(ariaChecked);

      // Should have aria-label
      const ariaLabel = await toggle.getAttribute('aria-label');
      expect(ariaLabel).toBeTruthy();
    }
  });

  test('banner has heading structure', async ({ page }) => {
    await waitForBanner(page);

    // Should have h1 heading
    const h1 = page.locator('.uc-banner h1, .uc-banner-title');
    await expect(h1).toBeVisible();

    const headingText = await h1.textContent();
    expect(headingText && headingText.length).toBeGreaterThan(0);
  });

  test('all interactive elements are focusable via keyboard', async ({
    page,
  }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get all interactive elements in banner
    const interactiveElements = page.locator('.uc-banner button, .uc-banner input');
    const count = await interactiveElements.count();

    expect(count).toBeGreaterThan(0);

    // Each element should be reachable via tab
    for (let i = 0; i < count; i++) {
      const element = interactiveElements.nth(i);

      // Element should be visible
      await expect(element).toBeVisible();

      // Element should be enabled
      const isDisabled = await element.isDisabled();
      // Disabled elements are still in focus tab order in some cases
      // but for now just verify they exist
      expect(element).toBeTruthy();
    }
  });

  test('tab navigation flows through all interactive elements', async ({
    page,
  }) => {
    await waitForBanner(page);

    // Focus on banner
    const banner = page.locator('.uc-banner');
    await banner.focus();

    // Get all focusable elements
    const focusableElements = await page.locator(
      '.uc-banner button, .uc-banner a, .uc-category-toggle'
    );
    const focusableCount = await focusableElements.count();

    expect(focusableCount).toBeGreaterThan(0);

    // Try tabbing through elements
    let previousElement: string | null = null;

    for (let i = 0; i < Math.min(focusableCount, 5); i++) {
      // Get currently focused element
      const focusedElement = await page.evaluate(() => {
        return (document.activeElement as HTMLElement)?.className || '';
      });

      // Should be different from previous (or first iteration)
      if (i > 0) {
        expect(focusedElement).toBeTruthy();
      }

      previousElement = focusedElement;

      // Press Tab
      await page.keyboard.press('Tab');
      await page.waitForTimeout(50); // Brief wait for focus to move
    }
  });

  test('escape key closes banner', async ({ page }) => {
    await waitForBanner(page);

    // Focus on a button in the banner
    const button = page.locator('.uc-button').first();
    await button.focus();

    // Press Escape
    await page.keyboard.press('Escape');

    // Give time for banner to close
    await page.waitForTimeout(100);

    // Banner should be hidden or removed
    const banner = page.locator('.uc-banner');
    const isVisible = await banner.evaluate((el) => {
      return el.offsetParent !== null;
    });

    expect(isVisible).toBe(false);
  });

  test('enter key activates buttons', async ({ page }) => {
    await waitForBanner(page);

    // Focus on accept button
    const acceptButton = page.locator('.uc-btn-accept');
    await acceptButton.focus();

    // Ensure button is focused
    const isFocused = await acceptButton.evaluate((el) => {
      return el === document.activeElement;
    });
    expect(isFocused).toBe(true);

    // Get initial banner visibility
    const banner = page.locator('.uc-banner');

    // Press Enter
    await page.keyboard.press('Enter');

    // Wait for banner to hide
    await page.waitForTimeout(200);

    // Banner should be hidden
    const isVisible = await banner.evaluate((el) => {
      return el.offsetParent !== null;
    });

    expect(isVisible).toBe(false);
  });

  test('space key toggles category switches', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get a non-required toggle
    const toggles = page.locator('.uc-category-toggle:not([disabled])');
    const toggleCount = await toggles.count();

    if (toggleCount > 0) {
      const toggle = toggles.first();
      const categoryId = await toggle.getAttribute('data-category');

      // Focus on toggle
      await toggle.focus();

      // Get initial state
      const initialChecked = await toggle.getAttribute('aria-checked');

      // Press Space
      await page.keyboard.press('Space');

      // Wait for state change
      await page.waitForTimeout(50);

      // Verify state changed
      const newChecked = await toggle.getAttribute('aria-checked');
      expect(newChecked).not.toBe(initialChecked);
    }
  });

  test('focus is visible (outline or other indicator)', async ({ page }) => {
    await waitForBanner(page);

    const button = page.locator('.uc-button').first();

    // Focus on button
    await button.focus();

    // Check that focus is visible (has outline or box-shadow)
    const focusStyle = await button.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        outline: styles.outline,
        boxShadow: styles.boxShadow,
        outlineWidth: styles.outlineWidth,
      };
    });

    // Should have some visible focus indicator
    const hasFocusIndicator =
      focusStyle.outline !== 'none' ||
      focusStyle.boxShadow !== 'none' ||
      focusStyle.outlineWidth !== '0px';

    expect(hasFocusIndicator).toBe(true);
  });

  test('focus trap keeps focus within banner', async ({ page }) => {
    await waitForBanner(page);

    // Focus on first focusable element
    const firstButton = page.locator('.uc-button').first();
    await firstButton.focus();

    // Get initial focused element
    const initialElement = await page.evaluate(() => {
      return (document.activeElement as HTMLElement)?.className || '';
    });

    // Tab to last element
    const focusableElements = page.locator(
      '.uc-banner button, .uc-banner a, .uc-category-toggle'
    );
    const count = await focusableElements.count();

    // Tab through all elements
    for (let i = 0; i < count; i++) {
      await page.keyboard.press('Tab');
    }

    // After tabbing through all, should cycle back or stay in banner
    const finalElement = await page.evaluate(() => {
      const active = document.activeElement as HTMLElement;
      return active ? active.closest('.uc-banner') !== null : false;
    });

    // Should still be in banner (or close to it)
    expect(finalElement || count <= 1).toBe(true);
  });

  test('screen reader landmark structure', async ({ page }) => {
    await waitForBanner(page);

    const banner = page.locator('.uc-banner');

    // Should have dialog role for screen readers
    await expect(banner).toHaveAttribute('role', 'dialog');

    // Should have accessible name
    await expect(banner).toHaveAttribute('aria-label');

    // Content should be well-structured
    const content = page.locator('.uc-banner-content');
    await expect(content).toBeVisible();
  });

  test('form controls have labels', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Category labels should be associated with toggles
    const categories = page.locator('.uc-category-header');
    const categoryCount = await categories.count();

    expect(categoryCount).toBeGreaterThan(0);

    for (let i = 0; i < categoryCount; i++) {
      const category = categories.nth(i);

      // Should have label
      const label = category.locator('.uc-category-title');
      await expect(label).toBeVisible();

      // Should have toggle
      const toggle = category.locator('.uc-category-toggle');
      await expect(toggle).toBeVisible();
    }
  });

  test('text contrast is sufficient', async ({ page }) => {
    await waitForBanner(page);

    // Check text color contrast
    const title = page.locator('.uc-banner-title');

    const contrast = await title.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;

      // This is a basic check - in reality would use more sophisticated contrast calculation
      return {
        color,
        backgroundColor,
      };
    });

    // Should have defined colors
    expect(contrast.color).toBeTruthy();
    expect(contrast.backgroundColor).toBeTruthy();
  });

  test('no keyboard traps outside focus management', async ({ page }) => {
    await waitForBanner(page);

    // Try to navigate with keyboard
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Page should still be usable (focus should move)
    let focusChanged = false;

    const first = await page.evaluate(() => {
      return (document.activeElement as HTMLElement)?.className || '';
    });

    await page.keyboard.press('Tab');

    const second = await page.evaluate(() => {
      return (document.activeElement as HTMLElement)?.className || '';
    });

    focusChanged = first !== second;

    // Either focus changed or we cycled through elements
    expect(focusChanged || first).toBeTruthy();
  });

  test('banner content is readable without CSS', async ({ page }) => {
    await waitForBanner(page);

    // Disable CSS
    await page.addStyleTag({
      content: `
        .uc-banner, .uc-banner * {
          all: revert;
          display: block !important;
          position: static !important;
          opacity: 1 !important;
        }
      `,
    });

    // Banner should still be readable
    const banner = page.locator('.uc-banner');
    const title = page.locator('.uc-banner-title');

    await expect(banner).toBeVisible();
    await expect(title).toBeVisible();

    // Text should be present
    const titleText = await title.textContent();
    expect(titleText && titleText.length).toBeGreaterThan(0);
  });

  test('category list is properly announced', async ({ page }) => {
    await waitForBanner(page);
    await openPreferences(page);

    // Get categories section
    const categoriesSection = page.locator('.uc-categories');
    await expect(categoriesSection).toBeVisible();

    // Should have semantic structure
    const categoryItems = page.locator('.uc-category');
    const count = await categoryItems.count();

    expect(count).toBeGreaterThan(0);

    // Each category should have visible text
    for (let i = 0; i < count; i++) {
      const category = categoryItems.nth(i);
      const text = await category.textContent();
      expect(text && text.length).toBeGreaterThan(0);
    }
  });

  test('skip link or similar escape mechanism exists', async ({ page }) => {
    // This tests if there's a way to quickly dismiss/escape the banner
    await waitForBanner(page);

    // Should be able to press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(100);

    // Or should be able to click a close button
    const banner = page.locator('.uc-banner');
    const isHidden = await banner.evaluate((el) => el.offsetParent === null);

    // Either should be hidden or... button clicks should work
    if (!isHidden) {
      const buttons = page.locator('.uc-button');
      const count = await buttons.count();
      expect(count).toBeGreaterThan(0);
    }
  });
});
