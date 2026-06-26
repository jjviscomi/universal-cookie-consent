/**
 * E2E Test Helpers for Universal Cookie Consent
 * Shared utilities and helper functions for testing the consent banner
 */

import { Page, expect } from '@playwright/test';

/**
 * Clears the consent cookie from the page
 * @param page - Playwright page object
 */
export async function clearConsentCookie(page: Page): Promise<void> {
  await page.context().clearCookies({ name: '__uc_consent' });
}

/**
 * Gets the consent cookie value
 * @param page - Playwright page object
 * @returns The consent cookie value or null if not found
 */
export async function getConsentCookie(page: Page): Promise<string | null> {
  const cookies = await page.context().cookies();
  const consentCookie = cookies.find((c) => c.name === '__uc_consent');
  return consentCookie?.value || null;
}

/**
 * Accepts all cookie categories
 * @param page - Playwright page object
 */
export async function acceptAll(page: Page): Promise<void> {
  const acceptButton = page.locator('.uc-btn-accept');
  await expect(acceptButton).toBeVisible();
  await acceptButton.click();
  // Wait for banner to hide
  await page.locator('.uc-banner').evaluate((el) => {
    return new Promise((resolve) => {
      if (el.style.display === 'none') {
        resolve(true);
      } else {
        const observer = new MutationObserver(() => {
          if (el.style.display === 'none') {
            observer.disconnect();
            resolve(true);
          }
        });
        observer.observe(el, { attributes: true, attributeFilter: ['style'] });
      }
    });
  });
}

/**
 * Rejects all non-required categories
 * @param page - Playwright page object
 */
export async function rejectAll(page: Page): Promise<void> {
  const rejectButton = page.locator('.uc-btn-reject');
  await expect(rejectButton).toBeVisible();
  await rejectButton.click();
  // Wait for banner to hide
  await page.locator('.uc-banner').evaluate((el) => {
    return new Promise((resolve) => {
      if (el.style.display === 'none') {
        resolve(true);
      } else {
        const observer = new MutationObserver(() => {
          if (el.style.display === 'none') {
            observer.disconnect();
            resolve(true);
          }
        });
        observer.observe(el, { attributes: true, attributeFilter: ['style'] });
      }
    });
  });
}

/**
 * Opens the preferences panel (expands categories)
 * @param page - Playwright page object
 */
export async function openPreferences(page: Page): Promise<void> {
  const banner = page.locator('.uc-banner');
  await expect(banner).toBeVisible();
  // Preferences should already be visible in the banner
  // If there's a specific button to expand, click it
  const preferencesArea = page.locator('.uc-categories');
  await expect(preferencesArea).toBeVisible();
}

/**
 * Toggles a specific category consent
 * @param page - Playwright page object
 * @param categoryId - The category ID to toggle
 */
export async function toggleCategory(page: Page, categoryId: string): Promise<void> {
  const toggle = page.locator(`.uc-category-toggle[data-category="${categoryId}"]`);
  await expect(toggle).toBeVisible();
  await toggle.click();
}

/**
 * Sets consent for specific categories
 * @param page - Playwright page object
 * @param categories - Object with category IDs as keys and boolean values
 */
export async function setConsent(
  page: Page,
  categories: Record<string, boolean>
): Promise<void> {
  for (const [categoryId, shouldConsent] of Object.entries(categories)) {
    const toggle = page.locator(`.uc-category-toggle[data-category="${categoryId}"]`);
    const isChecked = await toggle.evaluate((el) => el.classList.contains('uc-active'));

    if (isChecked !== shouldConsent) {
      await toggle.click();
    }
  }
}

/**
 * Gets the current consent state from the page
 * @param page - Playwright page object
 * @returns The consent state
 */
export async function getConsentState(page: Page): Promise<Record<string, boolean> | null> {
  const cookieValue = await getConsentCookie(page);
  if (!cookieValue) {
    return null;
  }

  try {
    const decoded = decodeURIComponent(cookieValue);
    const parsed = JSON.parse(decoded);
    return parsed.categories || null;
  } catch {
    return null;
  }
}

/**
 * Saves current preferences
 * @param page - Playwright page object
 */
export async function savePreferences(page: Page): Promise<void> {
  // Check if there's a save button visible, otherwise accept button saves preferences
  const saveButton = page.locator('.uc-btn-save');
  if (await saveButton.isVisible()) {
    await saveButton.click();
  } else {
    // In some implementations, the accept button is used to save
    const acceptButton = page.locator('.uc-btn-accept');
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
  }
}

/**
 * Checks if banner is visible
 * @param page - Playwright page object
 * @returns True if banner is visible
 */
export async function isBannerVisible(page: Page): Promise<boolean> {
  const banner = page.locator('.uc-banner');
  try {
    await expect(banner).toBeVisible({ timeout: 1000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Waits for banner to appear
 * @param page - Playwright page object
 */
export async function waitForBanner(page: Page): Promise<void> {
  await page.locator('.uc-banner').waitFor({ state: 'visible', timeout: 5000 });
}

/**
 * Resets consent via the page's reset button
 * @param page - Playwright page object
 */
export async function resetConsentViaButton(page: Page): Promise<void> {
  const resetButton = page.locator('button:has-text("Reset Consent Preferences")');
  await resetButton.click();
  // Wait a moment for the cookie to be cleared and banner to reappear
  await page.waitForTimeout(500);
}

/**
 * Gets all visible category toggle elements
 * @param page - Playwright page object
 * @returns Array of category IDs
 */
export async function getVisibleCategories(page: Page): Promise<string[]> {
  const toggles = page.locator('.uc-category-toggle');
  const count = await toggles.count();
  const categories: string[] = [];

  for (let i = 0; i < count; i++) {
    const categoryId = await toggles.nth(i).getAttribute('data-category');
    if (categoryId) {
      categories.push(categoryId);
    }
  }

  return categories;
}

/**
 * Checks if a category toggle is disabled
 * @param page - Playwright page object
 * @param categoryId - The category ID
 * @returns True if disabled
 */
export async function isCategoryDisabled(page: Page, categoryId: string): Promise<boolean> {
  const toggle = page.locator(`.uc-category-toggle[data-category="${categoryId}"]`);
  return toggle.isDisabled();
}

/**
 * Gets the aria-checked state of a category toggle
 * @param page - Playwright page object
 * @param categoryId - The category ID
 * @returns The aria-checked value
 */
export async function getCategoryCheckedState(page: Page, categoryId: string): Promise<string> {
  const toggle = page.locator(`.uc-category-toggle[data-category="${categoryId}"]`);
  return toggle.getAttribute('aria-checked') || '';
}
