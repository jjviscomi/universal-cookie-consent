/**
 * Cookie consent banner component
 * Main UI element for displaying and managing cookie consent
 */

import type { ConsentConfig, ConsentState, ConsentEvent, CookieCategory } from '../types/index.js';
import { injectBannerStyles, applyTheme } from '../styles/banner-styles.js';

/**
 * Cookie banner component
 * Handles rendering, interactions, and state management of the consent banner
 */
export class CookieBanner {
  private config: ConsentConfig;
  private containerElement: HTMLElement | null = null;
  private overlayElement: HTMLElement | null = null;
  private modalElement: HTMLElement | null = null;
  private modalOverlayElement: HTMLElement | null = null;
  private consentState: ConsentState | null = null;
  private eventListeners: Map<string, Set<(event: ConsentEvent) => void>> = new Map();
  /* @internal */ public _expandedCategories: Set<string> = new Set();

  /**
   * Creates a new cookie banner instance
   *
   * @param config Banner configuration
   * @param initialState Optional initial consent state
   */
  constructor(config: ConsentConfig, initialState?: ConsentState) {
    this.config = config;
    this.consentState = initialState || this.createEmptyState();

    // Inject styles
    injectBannerStyles(config.customCSS);

    // Apply theme
    const themeObject = {
      primaryColor: config.theme.primaryColor,
      backgroundColor: config.theme.backgroundColor,
      textColor: config.theme.textColor,
      borderColor: config.theme.borderColor,
      buttonColor: config.theme.buttonColor,
      buttonTextColor: config.theme.buttonTextColor,
      secondaryButtonColor: config.theme.secondaryButtonColor,
      secondaryButtonTextColor: config.theme.secondaryButtonTextColor,
      borderRadius: config.theme.borderRadius,
    };
    applyTheme(themeObject);
  }

  /**
   * Renders the banner in the DOM
   * Creates all necessary elements and attaches event listeners
   */
  public render(): void {
    // Prevent double rendering
    if (this.containerElement) {
      return;
    }

    if (typeof document === 'undefined') {
      return;
    }

    // Create main container
    this.containerElement = document.createElement('div');
    this.containerElement.className = `uc-banner uc-${this.config.position}`;
    if (this.config.theme.darkMode) {
      this.containerElement.classList.add('uc-dark');
    }
    this.containerElement.setAttribute('role', 'dialog');
    this.containerElement.setAttribute('aria-label', 'Cookie Consent');
    this.containerElement.setAttribute('aria-modal', 'true');
    if (this.config.rtl) {
      this.containerElement.setAttribute('dir', 'rtl');
    }

    // Create overlay for center positioning
    if (this.config.position === 'center') {
      this.overlayElement = document.createElement('div');
      this.overlayElement.className = 'uc-banner-overlay uc-active';
      this.overlayElement.addEventListener('click', () => this.hide());
      document.body.appendChild(this.overlayElement);
    }

    // Build banner content
    const html = this.buildBannerHTML();
    this.containerElement.innerHTML = html;

    // Attach event listeners
    this.attachEventListeners();

    // Append to body
    document.body.appendChild(this.containerElement);

    // Re-apply theme to the actual banner element (constructor may have fallen back to :root)
    const themeObject: Record<string, string> = {};
    if (this.config.theme.primaryColor) themeObject.primaryColor = this.config.theme.primaryColor;
    if (this.config.theme.backgroundColor) themeObject.backgroundColor = this.config.theme.backgroundColor;
    if (this.config.theme.textColor) themeObject.textColor = this.config.theme.textColor;
    if (this.config.theme.borderColor) themeObject.borderColor = this.config.theme.borderColor;
    if (this.config.theme.buttonColor) themeObject.buttonColor = this.config.theme.buttonColor;
    if (this.config.theme.buttonTextColor) themeObject.buttonTextColor = this.config.theme.buttonTextColor;
    if (this.config.theme.secondaryButtonColor) themeObject.secondaryButtonColor = this.config.theme.secondaryButtonColor;
    if (this.config.theme.secondaryButtonTextColor) themeObject.secondaryButtonTextColor = this.config.theme.secondaryButtonTextColor;
    if (this.config.theme.borderRadius) themeObject.borderRadius = this.config.theme.borderRadius;
    applyTheme(themeObject, this.containerElement);

    // Clean up any CSS vars that leaked to :root during constructor
    const rootStyle = document.documentElement.style;
    ['--uc-primary', '--uc-bg', '--uc-text', '--uc-border', '--uc-btn-bg', '--uc-btn-text',
     '--uc-btn2-bg', '--uc-btn2-text', '--uc-radius', '--uc-active'].forEach(v => rootStyle.removeProperty(v));

    // Apply animations if enabled
    if (this.config.animations && this.containerElement) {
      void this.containerElement.offsetHeight; // Trigger reflow
    }

    // Emit opened event
    this.emitEvent('opened');

    // Call callback
    if (this.config.onBannerOpen) {
      this.config.onBannerOpen();
    }

    // Focus management
    if (this.config.a11y.focusManagement) {
      this.manageFocus();
    }
  }

  /**
   * Shows the banner
   */
  public show(): void {
    if (!this.containerElement) {
      this.render();
      return;
    }

    this.containerElement.style.display = '';

    if (this.overlayElement) {
      this.overlayElement.style.display = '';
    }

    this.emitEvent('opened');

    if (this.config.onBannerOpen) {
      this.config.onBannerOpen();
    }
  }

  /**
   * Hides the banner
   */
  public hide(): void {
    if (this.containerElement) {
      this.containerElement.style.display = 'none';
    }

    if (this.overlayElement) {
      this.overlayElement.style.display = 'none';
    }

    // Also hide the modal if open
    this.hideModal();

    this.emitEvent('closed');

    if (this.config.onBannerClose) {
      this.config.onBannerClose();
    }
  }

  /**
   * Toggles banner visibility
   */
  public toggle(): void {
    if (this.containerElement?.style.display === 'none') {
      this.show();
    } else {
      this.hide();
    }
  }

  /**
   * Updates consent state
   *
   * @param categories Updated category consent values
   */
  public updateConsent(categories: Record<string, boolean>): void {
    if (!this.consentState) {
      return;
    }

    // Update state
    this.consentState.categories = categories;
    this.consentState.timestamp = Date.now();

    // Update UI — both banner and modal toggles
    this.updateCategoryToggles();

    // Emit event
    this.emitEvent('updated');

    // Call callback
    if (this.config.onConsentChange) {
      this.config.onConsentChange(this.consentState);
    }
  }

  /**
   * Accepts all categories
   */
  public acceptAll(): void {
    const categories: Record<string, boolean> = {};

    for (const category of this.config.categories || []) {
      categories[category.id] = true;
    }

    this.updateConsent(categories);
    this.emitEvent('accepted');
    this.hide();
  }

  /**
   * Rejects all non-required categories
   */
  public rejectAll(): void {
    const categories: Record<string, boolean> = {};

    for (const category of this.config.categories || []) {
      categories[category.id] = category.required;
    }

    this.updateConsent(categories);
    this.emitEvent('rejected');
    this.hide();
  }

  /**
   * Gets current consent state
   *
   * @returns Current consent state
   */
  public getConsentState(): ConsentState | null {
    return this.consentState;
  }

  /**
   * Sets consent state
   *
   * @param state New consent state
   */
  public setConsentState(state: ConsentState): void {
    this.consentState = state;
    this.updateCategoryToggles();
  }

  /**
   * Registers event listener
   *
   * @param eventType Event type
   * @param handler Event handler
   */
  public on(
    eventType: 'updated' | 'accepted' | 'rejected' | 'opened' | 'closed',
    handler: (event: ConsentEvent) => void
  ): () => void {
    if (!this.eventListeners.has(eventType)) {
      this.eventListeners.set(eventType, new Set());
    }

    const listeners = this.eventListeners.get(eventType)!;
    listeners.add(handler);

    // Return unsubscribe function
    return () => {
      listeners.delete(handler);
    };
  }

  /**
   * Destroys the banner and removes from DOM
   */
  public destroy(): void {
    // Detach event listeners
    if (this.containerElement) {
      this.containerElement.remove();
      this.containerElement = null;
    }

    if (this.overlayElement) {
      this.overlayElement.remove();
      this.overlayElement = null;
    }

    if (this.modalElement) {
      this.modalElement.remove();
      this.modalElement = null;
    }

    if (this.modalOverlayElement) {
      this.modalOverlayElement.remove();
      this.modalOverlayElement = null;
    }

    // Clear event listeners
    this.eventListeners.clear();
  }

  // ─── HTML builders ────────────────────────────────────────

  /**
   * Builds HTML for the banner
   */
  private buildBannerHTML(): string {
    const isBarMode = this.config.position === 'bar-bottom' || this.config.position === 'bar-top';

    if (isBarMode) {
      return this.buildBarHTML();
    }

    return this.buildCardHTML();
  }

  /**
   * Builds HTML for the full-width bar layout (default)
   * Contains title, description, Accept All / Reject All / Customise / X close
   */
  private buildBarHTML(): string {
    const trans = this.config.translations || {};

    let html = '<div class="uc-banner-content">';

    // Horizontal row: [text] [buttons] [close]
    html += '<div class="uc-banner-initial">';

    // Text section
    html += '<div class="uc-banner-text">';
    html += `<h1 class="uc-banner-title">${trans.title || 'We value your privacy'}</h1>`;
    if (trans.description) {
      let desc = trans.description;
      if (this.config.privacyPolicyUrl) {
        desc += ` <a href="${this.config.privacyPolicyUrl}" target="_blank" rel="noopener noreferrer" tabindex="0">${trans.privacyPolicy || 'Privacy Policy'}</a>`;
      }
      html += `<p class="uc-banner-description">${desc}</p>`;
    }
    html += '</div>';

    // Action buttons
    html += '<div class="uc-banner-actions">';
    html += `<button class="uc-button uc-button-primary uc-btn-accept" tabindex="0">${trans.acceptAll || 'Accept All'}</button>`;
    html += `<button class="uc-button uc-button-secondary uc-btn-reject" tabindex="0">${trans.rejectAll || 'Reject All'}</button>`;
    html += `<button class="uc-button uc-button-secondary uc-btn-customise" tabindex="0">${(trans as Record<string, string>).customise || 'Customise'}</button>`;
    html += `<button class="uc-btn-close" aria-label="${trans.close || 'Close'}" tabindex="0">&times;</button>`;
    html += '</div>';

    html += '</div>'; // end uc-banner-initial

    // Powered by
    if (this.config.showPoweredBy) {
      html += `<div class="uc-powered-by"><a href="https://github.com/jjviscomi/universal-cookie-consent" target="_blank" rel="noopener noreferrer">🍪 ${trans.poweredBy || 'Powered by universal-cookie-consent'}</a></div>`;
    }

    html += '</div>'; // end uc-banner-content

    return html;
  }

  /**
   * Builds HTML for the classic card/box layout
   */
  private buildCardHTML(): string {
    const trans = this.config.translations || {};
    const categories = this.config.categories || [];

    let html = '<div class="uc-banner-content">';

    // Title
    html += `<h1 class="uc-banner-title">${trans.title || 'Cookie Consent'}</h1>`;

    // Description
    if (trans.description) {
      html += `<p class="uc-banner-description">${trans.description}</p>`;
    }

    // Privacy policy link
    if (this.config.privacyPolicyUrl) {
      html += `<div class="uc-privacy-link"><a href="${this.config.privacyPolicyUrl}" target="_blank" rel="noopener noreferrer" tabindex="0">${trans.privacyPolicy || 'Privacy Policy'}</a></div>`;
    }

    // Categories
    html += '<div class="uc-categories">';

    for (const category of categories) {
      html += this.buildCategoryHTML(category);
    }

    html += '</div>';

    // Buttons
    html += '<div class="uc-button-group">';
    html += `<button class="uc-button uc-button-secondary uc-btn-reject" tabindex="0">${trans.rejectAll || 'Reject All'}</button>`;
    html += `<button class="uc-button uc-button-primary uc-btn-accept" tabindex="0">${trans.acceptAll || 'Accept All'}</button>`;
    html += '</div>';

    // Powered by
    if (this.config.showPoweredBy) {
      html += `<div class="uc-powered-by"><a href="https://github.com/jjviscomi/universal-cookie-consent" target="_blank" rel="noopener noreferrer">🍪 ${trans.poweredBy || 'Powered by universal-cookie-consent'}</a></div>`;
    }

    html += '</div>';

    return html;
  }

  /**
   * Builds HTML for a single category card
   * Uses "ALWAYS ACTIVE" label for required categories instead of a lock icon
   */
  private buildCategoryHTML(category: CookieCategory): string {
    const isRequired = category.required;
    const isEnabled = this.consentState?.categories[category.id] || false;
    const descId = `uc-desc-${category.id}`;

    let html = '<div class="uc-category">';
    html += '<div class="uc-category-header">';

    // Left: title + always-active label
    html += '<div class="uc-category-info">';
    html += `<span class="uc-category-title" id="uc-label-${category.id}">${category.label}</span>`;
    if (isRequired) {
      html += '<span class="uc-category-required">Always Active</span>';
    }
    html += '</div>';

    // Right: toggle switch
    html += `<button class="uc-category-toggle ${isEnabled ? 'uc-active' : ''}" data-category="${category.id}" ${isRequired ? 'disabled' : ''} aria-label="Toggle ${category.label}" aria-describedby="${descId}" role="switch" aria-checked="${isEnabled}" tabindex="0"></button>`;
    html += '</div>'; // end uc-category-header

    html += `<p class="uc-category-description" id="${descId}">${category.description}</p>`;

    html += '</div>'; // end uc-category

    return html;
  }

  // ─── Preferences modal ───────────────────────────────────

  /**
   * Opens the "Cookie Preferences" modal — a centered dialog with overlay
   * Contains category toggles with ALWAYS ACTIVE labels, Reject All + Save Preferences
   */
  public showModal(): void {
    if (typeof document === 'undefined') {
      return;
    }

    // Remove existing modal if any
    this.hideModal();

    const trans = this.config.translations || {};
    const categories = this.config.categories || [];

    // Create overlay
    this.modalOverlayElement = document.createElement('div');
    this.modalOverlayElement.className = 'uc-modal-overlay';
    this.modalOverlayElement.addEventListener('click', () => this.hideModal());
    document.body.appendChild(this.modalOverlayElement);

    // Create modal
    this.modalElement = document.createElement('div');
    this.modalElement.className = 'uc-modal';
    if (this.config.theme.darkMode) {
      this.modalElement.classList.add('uc-dark');
    }
    this.modalElement.setAttribute('role', 'dialog');
    this.modalElement.setAttribute('aria-label', 'Cookie Preferences');
    this.modalElement.setAttribute('aria-modal', 'true');
    if (this.config.rtl) {
      this.modalElement.setAttribute('dir', 'rtl');
    }

    // Build modal HTML
    let html = '';

    // Header
    html += '<div class="uc-modal-header">';
    html += `<h2 class="uc-modal-title">${trans.cookiePreferences || 'Cookie Preferences'}</h2>`;
    html += `<button class="uc-btn-close uc-modal-close" aria-label="${trans.close || 'Close'}" tabindex="0">&times;</button>`;
    html += '</div>';

    // Body — category list
    html += '<div class="uc-modal-body">';
    for (const category of categories) {
      html += this.buildCategoryHTML(category);
    }
    html += '</div>';

    // Footer — buttons
    html += '<div class="uc-modal-footer">';
    html += `<button class="uc-button uc-button-secondary uc-btn-reject" tabindex="0">${trans.rejectAll || 'Reject All'}</button>`;
    html += `<button class="uc-button uc-button-primary uc-btn-save" tabindex="0">${trans.savePreferences || 'Save Preferences'}</button>`;
    html += '</div>';

    this.modalElement.innerHTML = html;
    document.body.appendChild(this.modalElement);

    // Attach modal event listeners
    this.attachModalEventListeners();

    // Focus the modal
    const firstFocusable = this.modalElement.querySelector('button') as HTMLElement;
    if (firstFocusable) {
      firstFocusable.focus();
    }
  }

  /**
   * Hides and removes the preferences modal
   */
  public hideModal(): void {
    if (this.modalElement) {
      this.modalElement.remove();
      this.modalElement = null;
    }
    if (this.modalOverlayElement) {
      this.modalOverlayElement.remove();
      this.modalOverlayElement = null;
    }
  }

  /**
   * Attaches event listeners to the preferences modal
   */
  private attachModalEventListeners(): void {
    if (!this.modalElement) {
      return;
    }

    // Close button
    const closeBtn = this.modalElement.querySelector('.uc-modal-close');
    closeBtn?.addEventListener('click', () => this.hideModal());

    // Reject all
    const rejectBtn = this.modalElement.querySelector('.uc-btn-reject');
    rejectBtn?.addEventListener('click', () => this.rejectAll());

    // Save preferences
    const saveBtn = this.modalElement.querySelector('.uc-btn-save');
    saveBtn?.addEventListener('click', () => this.savePreferences());

    // Category toggles
    const toggles = this.modalElement.querySelectorAll('.uc-category-toggle');
    toggles.forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        const categoryId = (e.target as HTMLElement).getAttribute('data-category');
        if (categoryId && this.consentState) {
          const newState = { ...this.consentState.categories };
          newState[categoryId] = !newState[categoryId];
          // Update state but don't hide — user is still customising
          this.consentState.categories = newState;
          this.consentState.timestamp = Date.now();
          // Update toggle visuals in the modal
          this.updateModalToggles();
        }
      });
    });

    // Escape key
    this.modalElement.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        this.hideModal();
      }
    });
  }

  /**
   * Updates toggle visuals within the modal
   */
  private updateModalToggles(): void {
    if (!this.modalElement || !this.consentState) {
      return;
    }

    const toggles = this.modalElement.querySelectorAll('.uc-category-toggle');
    toggles.forEach((toggle) => {
      const categoryId = toggle.getAttribute('data-category');
      if (categoryId) {
        const isEnabled = this.consentState!.categories[categoryId];
        if (isEnabled) {
          toggle.classList.add('uc-active');
          toggle.setAttribute('aria-checked', 'true');
        } else {
          toggle.classList.remove('uc-active');
          toggle.setAttribute('aria-checked', 'false');
        }
      }
    });
  }

  // ─── Backward-compatible methods ──────────────────────────

  /**
   * Toggles the customise panel / opens modal
   * For bar mode: opens the preferences modal
   * For card mode: no-op (categories already visible)
   */
  public toggleCustomisePanel(): void {
    this.showModal();
  }

  /**
   * Saves current preferences and hides everything
   */
  public savePreferences(): void {
    if (!this.consentState) {
      return;
    }

    this.emitEvent('updated');
    this.hideModal();
    this.hide();

    if (this.config.onConsentChange) {
      this.config.onConsentChange(this.consentState);
    }
  }

  // ─── Event listeners ──────────────────────────────────────

  /**
   * Attaches event listeners to banner elements
   */
  private attachEventListeners(): void {
    if (!this.containerElement) {
      return;
    }

    // Accept all button
    const acceptBtn = this.containerElement.querySelector('.uc-btn-accept');
    acceptBtn?.addEventListener('click', () => this.acceptAll());

    // Reject all button
    const rejectBtn = this.containerElement.querySelector('.uc-btn-reject');
    rejectBtn?.addEventListener('click', () => this.rejectAll());

    // Customise button (bar mode) — opens modal
    const customiseBtn = this.containerElement.querySelector('.uc-btn-customise');
    customiseBtn?.addEventListener('click', () => this.showModal());

    // Close button (bar mode)
    const closeBtn = this.containerElement.querySelector('.uc-btn-close');
    closeBtn?.addEventListener('click', () => this.hide());

    // Save preferences button (kept for backward compat, though modal now handles this)
    const saveBtn = this.containerElement.querySelector('.uc-btn-save');
    saveBtn?.addEventListener('click', () => this.savePreferences());

    // Category toggles (for card mode where categories are inline)
    const toggles = this.containerElement.querySelectorAll('.uc-category-toggle');
    toggles.forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        const categoryId = (e.target as HTMLElement).getAttribute('data-category');
        if (categoryId && this.consentState) {
          const newState = { ...this.consentState.categories };
          newState[categoryId] = !newState[categoryId];
          this.updateConsent(newState);
        }
      });
    });

    // Privacy policy link
    const privacyLink = this.containerElement.querySelector('.uc-privacy-link a');
    if (privacyLink) {
      privacyLink.addEventListener('click', () => {
        // Allow default link behavior
      });
    }

    // Keyboard navigation
    if (this.config.a11y.keyboardNav) {
      this.containerElement.addEventListener('keydown', (e) => this.handleKeyboardNav(e));
    }
  }

  /**
   * Updates category toggle states in banner UI
   */
  private updateCategoryToggles(): void {
    if (!this.containerElement || !this.consentState) {
      return;
    }

    const toggles = this.containerElement.querySelectorAll('.uc-category-toggle');
    toggles.forEach((toggle) => {
      const categoryId = toggle.getAttribute('data-category');
      if (categoryId) {
        const isEnabled = this.consentState!.categories[categoryId];

        if (isEnabled) {
          toggle.classList.add('uc-active');
          toggle.setAttribute('aria-checked', 'true');
        } else {
          toggle.classList.remove('uc-active');
          toggle.setAttribute('aria-checked', 'false');
        }
      }
    });

    // Also update modal if open
    this.updateModalToggles();
  }

  /**
   * Emits consent event
   */
  private emitEvent(eventType: string): void {
    if (!this.consentState) {
      return;
    }

    const event: ConsentEvent = {
      type: eventType as any,
      categories: this.consentState.categories,
      timestamp: Date.now(),
    };

    const listeners = this.eventListeners.get(eventType as any);
    if (listeners) {
      for (const handler of listeners) {
        try {
          handler(event);
        } catch (error) {
          console.error('Error in event handler:', error);
        }
      }
    }
  }

  /**
   * Handles keyboard navigation
   */
  private handleKeyboardNav(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.hide();
    }
  }

  /**
   * Manages focus trap for accessibility with WCAG 2.2 compliance
   */
  private manageFocus(): void {
    if (!this.containerElement) {
      return;
    }

    const focusableElements = Array.from(
      this.containerElement.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ) as HTMLElement[];

    if (focusableElements.length > 0) {
      const firstElement = focusableElements[0];
      firstElement.focus({ preventScroll: false });

      firstElement.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest'
      });

      if (this.config.position === 'center') {
        this.setupFocusTrap(focusableElements);
      }
    }
  }

  /**
   * Sets up a focus trap to keep keyboard focus within the modal
   */
  private setupFocusTrap(focusableElements: HTMLElement[]): void {
    if (!this.containerElement || focusableElements.length === 0) {
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') {
        return;
      }

      const isShiftPressed = event.shiftKey;

      if (!isShiftPressed && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
        return;
      }

      if (isShiftPressed && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
        return;
      }
    };

    this.containerElement.addEventListener('keydown', handleKeyDown);
  }

  /**
   * Creates empty consent state
   */
  private createEmptyState(): ConsentState {
    const categories: Record<string, boolean> = {};

    for (const category of this.config.categories || []) {
      categories[category.id] = category.enabled;
    }

    return {
      categories,
      timestamp: Date.now(),
      version: '1.0.0',
      region: 'default',
      gpcDetected: false,
    };
  }
}
