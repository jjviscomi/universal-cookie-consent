/**
 * Consent validation and compliance checking
 * Ensures consent meets regulatory requirements
 */

import type {
  ConsentState,
  RegionConfig,
  ValidationResult,
  ComplianceReport,
} from '../types/index.js';

/**
 * Validates consent state against requirements
 */
export class ConsentValidator {
  /**
   * Validates consent state against regulatory requirements
   *
   * @param state Consent state to validate
   * @param regionConfig Region configuration
   * @param validForDays How many days the consent should be valid
   * @returns Validation result
   */
  static validateConsent(
    state: ConsentState,
    regionConfig: RegionConfig,
    validForDays: number = 365
  ): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check required categories
    for (const category of regionConfig.categories) {
      if (category.required && !state.categories[category.id]) {
        errors.push(
          `Required category '${category.label}' (${category.id}) must be accepted`
        );
      }
    }

    // Check consent not expired
    const expiryMs = validForDays * 24 * 60 * 60 * 1000;
    const isExpired = Date.now() - state.timestamp > expiryMs;

    if (isExpired) {
      warnings.push(
        `Consent expired after ${validForDays} days (${new Date(
          state.timestamp + expiryMs
        ).toISOString()})`
      );
    }

    // Check valid timestamp
    if (state.timestamp > Date.now()) {
      errors.push('Consent timestamp is in the future');
    }

    if (state.timestamp < 0) {
      errors.push('Invalid consent timestamp');
    }

    // Check region matches
    if (state.region !== regionConfig.region) {
      warnings.push(
        `Consent region (${state.region}) does not match current region (${regionConfig.region})`
      );
    }

    // Check categories exist
    for (const categoryId of Object.keys(state.categories)) {
      const exists = regionConfig.categories.some((c) => c.id === categoryId);
      if (!exists) {
        warnings.push(`Category '${categoryId}' not found in region config`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Gets comprehensive compliance report
   *
   * @param state Consent state
   * @param regionConfig Region configuration
   * @param validForDays Consent validity period in days
   * @returns Compliance report
   */
  static getComplianceStatus(
    state: ConsentState,
    regionConfig: RegionConfig,
    validForDays: number = 365
  ): ComplianceReport {
    // Check required categories
    const requiredCategories = regionConfig.categories.filter((c) => c.required);
    const requiredAccepted = requiredCategories.every(
      (c) => state.categories[c.id] === true
    );

    // Check expiry
    const expiryMs = validForDays * 24 * 60 * 60 * 1000;
    const notExpired = Date.now() - state.timestamp <= expiryMs;

    // Check timestamp validity
    const validTimestamp = state.timestamp > 0 && state.timestamp <= Date.now();

    // All checks
    const compliant = requiredAccepted && notExpired && validTimestamp;

    const details: string[] = [];

    if (!requiredAccepted) {
      const missing = requiredCategories
        .filter((c) => state.categories[c.id] !== true)
        .map((c) => c.label);
      details.push(`Missing required consent for: ${missing.join(', ')}`);
    }

    if (!notExpired) {
      const expiryDate = new Date(state.timestamp + expiryMs);
      details.push(`Consent expired on ${expiryDate.toISOString()}`);
    }

    if (!validTimestamp) {
      details.push('Invalid or future timestamp');
    }

    if (state.region !== regionConfig.region) {
      details.push(
        `Consent region (${state.region}) differs from current region (${regionConfig.region})`
      );
    }

    return {
      compliant,
      region: state.region,
      requiredAccepted,
      notExpired,
      versionMatch: true, // Version always matches in this context
      validTimestamp,
      details,
    };
  }

  /**
   * Checks if consent is sufficient for analytics
   *
   * @param state Consent state
   * @returns True if analytics consent given
   */
  static canUseAnalytics(state: ConsentState): boolean {
    return state.categories.analytics === true;
  }

  /**
   * Checks if consent is sufficient for marketing
   *
   * @param state Consent state
   * @returns True if marketing consent given
   */
  static canUseMarketing(state: ConsentState): boolean {
    return state.categories.marketing === true;
  }

  /**
   * Checks if consent is sufficient for social media
   *
   * @param state Consent state
   * @returns True if social media consent given
   */
  static canUseSocialMedia(state: ConsentState): boolean {
    return state.categories.social_media === true;
  }

  /**
   * Checks if consent is sufficient for functional cookies
   *
   * @param state Consent state
   * @returns True if functional consent given
   */
  static canUseFunctional(state: ConsentState): boolean {
    return state.categories.functional === true;
  }

  /**
   * Checks if necessary cookies are required (always true)
   *
   * @returns True (necessary cookies always allowed)
   */
  static canUseNecessary(): boolean {
    return true;
  }

  /**
   * Checks if category is allowed based on consent
   *
   * @param state Consent state
   * @param categoryId Category ID to check
   * @returns True if category is allowed
   */
  static isCategoryAllowed(state: ConsentState, categoryId: string): boolean {
    // Necessary is always allowed
    if (categoryId === 'necessary') {
      return true;
    }

    return state.categories[categoryId] === true;
  }

  /**
   * Gets list of categories user has consented to
   *
   * @param state Consent state
   * @returns Array of allowed category IDs
   */
  static getAllowedCategories(state: ConsentState): string[] {
    return Object.entries(state.categories)
      .filter(([, allowed]) => allowed)
      .map(([id]) => id);
  }

  /**
   * Gets list of categories user has rejected
   *
   * @param state Consent state
   * @returns Array of rejected category IDs
   */
  static getRejectedCategories(state: ConsentState): string[] {
    return Object.entries(state.categories)
      .filter(([, allowed]) => !allowed)
      .map(([id]) => id);
  }

  /**
   * Checks if consent is "fresh" (given within N days)
   *
   * @param state Consent state
   * @param days Number of days to consider "fresh"
   * @returns True if consent is fresh
   */
  static isFresh(state: ConsentState, days: number = 30): boolean {
    const freshMs = days * 24 * 60 * 60 * 1000;
    return Date.now() - state.timestamp <= freshMs;
  }

  /**
   * Calculates days until consent expires
   *
   * @param state Consent state
   * @param totalValidDays Total validity period in days
   * @returns Days remaining until expiry
   */
  static getDaysUntilExpiry(state: ConsentState, totalValidDays: number): number {
    const expiryMs = totalValidDays * 24 * 60 * 60 * 1000;
    const expiryDate = state.timestamp + expiryMs;
    const daysRemaining = Math.ceil((expiryDate - Date.now()) / (24 * 60 * 60 * 1000));
    return Math.max(0, daysRemaining);
  }
}
