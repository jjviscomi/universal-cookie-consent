/**
 * Banner CSS styles
 * Complete styling for the cookie consent banner
 * Tailwind-inspired utility classes with CSP compliance (no inline styles)
 */

/**
 * Complete CSS for the cookie consent banner
 * Includes responsive design, dark mode, RTL support, and animations
 */
export const BANNER_STYLES = `
/* ============================================================
   CSS Variables — scoped to banner & modal to prevent OS dark mode leaks
   ============================================================ */
.uc-banner,
.uc-modal {
  --uc-primary: #1f2937;
  --uc-primary-light: #374151;
  --uc-bg: #ffffff;
  --uc-bg-secondary: #f9fafb;
  --uc-text: #1f2937;
  --uc-text-secondary: #6b7280;
  --uc-border: #e5e7eb;
  --uc-button: #2563eb;
  --uc-button-text: #ffffff;
  --uc-button-secondary: transparent;
  --uc-button-secondary-text: #1f2937;
  --uc-radius: 0.75rem;
  --uc-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  --uc-transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --uc-active: #16a34a;
}

/* Explicit dark mode (only via .uc-dark class, never via OS preference) */
.uc-banner.uc-dark,
.uc-modal.uc-dark {
  --uc-primary: #f3f4f6;
  --uc-primary-light: #e5e7eb;
  --uc-bg: #1f2937;
  --uc-bg-secondary: #111827;
  --uc-text: #f3f4f6;
  --uc-text-secondary: #9ca3af;
  --uc-border: #374151;
  --uc-button: #3b82f6;
  --uc-button-text: #ffffff;
  --uc-button-secondary: transparent;
  --uc-button-secondary-text: #f3f4f6;
}

/* ============================================================
   Overlay — shared by center-positioned banners and the preferences modal
   ============================================================ */
.uc-banner-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999998;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.uc-banner-overlay.uc-active {
  opacity: 1;
  visibility: visible;
}

/* ============================================================
   Main banner container (the bottom/top bar or card)
   ============================================================ */
.uc-banner {
  position: fixed;
  z-index: 9999999;
  background-color: var(--uc-bg);
  color: var(--uc-text);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  box-shadow: var(--uc-shadow);
  border-radius: var(--uc-radius);
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* ============================================================
   Banner positioning — card variants
   ============================================================ */
.uc-banner.uc-bottom {
  bottom: 20px;
  left: 20px;
  right: 20px;
  max-width: 500px;
  animation: uc-slideIn 0.3s ease-out;
}

.uc-banner.uc-top {
  top: 20px;
  left: 20px;
  right: 20px;
  max-width: 500px;
  animation: uc-slideIn 0.3s ease-out;
}

.uc-banner.uc-bottom-left {
  bottom: 20px;
  left: 20px;
  max-width: 400px;
  animation: uc-slideIn 0.3s ease-out;
}

.uc-banner.uc-bottom-right {
  bottom: 20px;
  right: 20px;
  max-width: 400px;
  animation: uc-slideIn 0.3s ease-out;
}

.uc-banner.uc-center {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 600px;
  animation: uc-fadeIn 0.3s ease-out;
}

/* ============================================================
   Banner positioning — full-width bar variants (DEFAULT)
   ============================================================ */
.uc-banner.uc-bar-bottom {
  bottom: 0;
  left: 0;
  right: 0;
  border-radius: 0;
  padding: 18px 32px;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
  animation: uc-slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.uc-banner.uc-bar-top {
  top: 0;
  left: 0;
  right: 0;
  border-radius: 0;
  padding: 18px 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  animation: uc-slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Bar layout — horizontal row: [text] [buttons] [close] */
.uc-banner.uc-bar-bottom .uc-banner-content,
.uc-banner.uc-bar-top .uc-banner-content {
  max-width: 1280px;
  margin: 0 auto;
}

.uc-banner.uc-bar-bottom .uc-banner-initial,
.uc-banner.uc-bar-top .uc-banner-initial {
  display: flex;
  align-items: center;
  gap: 24px;
}

.uc-banner.uc-bar-bottom .uc-banner-text,
.uc-banner.uc-bar-top .uc-banner-text {
  flex: 1;
  min-width: 0;
}

.uc-banner.uc-bar-bottom .uc-banner-title,
.uc-banner.uc-bar-top .uc-banner-title {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 2px 0;
  color: var(--uc-text);
}

.uc-banner.uc-bar-bottom .uc-banner-description,
.uc-banner.uc-bar-top .uc-banner-description {
  font-size: 13px;
  color: var(--uc-text-secondary);
  margin: 0;
  line-height: 1.5;
}

.uc-banner.uc-bar-bottom .uc-banner-description a,
.uc-banner.uc-bar-top .uc-banner-description a {
  color: var(--uc-button);
  text-decoration: underline;
  font-weight: 500;
}

.uc-banner.uc-bar-bottom .uc-banner-actions,
.uc-banner.uc-bar-top .uc-banner-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* ============================================================
   Close button (X)
   ============================================================ */
.uc-btn-close {
  background: transparent;
  border: none;
  font-size: 22px;
  line-height: 1;
  color: var(--uc-text-secondary);
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: var(--uc-transition);
  flex-shrink: 0;
  scroll-margin: 8px;
  padding: 0;
}

.uc-btn-close:hover {
  background-color: var(--uc-bg-secondary);
  color: var(--uc-text);
}

.uc-btn-close:focus-visible {
  outline: 3px solid var(--uc-button);
  outline-offset: 2px;
}

/* ============================================================
   Preferences Modal — opened by Customise button
   ============================================================ */
.uc-modal {
  position: fixed;
  z-index: 10000000;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--uc-bg);
  color: var(--uc-text);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  border-radius: var(--uc-radius);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  width: 90%;
  max-width: 560px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  animation: uc-modalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.uc-modal[style*="display: none"] ~ .uc-modal-overlay {
  opacity: 0;
  visibility: hidden;
}

/* Modal overlay */
.uc-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999999;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

/* Modal header */
.uc-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 0;
}

.uc-modal-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: var(--uc-text);
}

/* Modal body — scrollable category list */
.uc-modal-body {
  padding: 16px 24px;
  overflow-y: auto;
  flex: 1;
}

/* Modal footer — action buttons */
.uc-modal-footer {
  padding: 16px 24px 20px;
  display: flex;
  justify-content: center;
  gap: 12px;
  border-top: 1px solid var(--uc-border);
}

/* ============================================================
   Category cards (used in modal)
   ============================================================ */
.uc-category {
  padding: 16px;
  margin-bottom: 10px;
  background-color: var(--uc-bg);
  border-radius: calc(var(--uc-radius) - 2px);
  border: 1px solid var(--uc-border);
}

.uc-category-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.uc-category-info {
  flex: 1;
  min-width: 0;
}

.uc-category-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--uc-text);
  display: block;
  margin: 0;
}

/* "ALWAYS ACTIVE" label for required categories */
.uc-category-required {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: var(--uc-active);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-top: 2px;
}

.uc-category-description {
  font-size: 13px;
  color: var(--uc-text-secondary);
  margin: 6px 0 0 0;
  line-height: 1.5;
}

/* ============================================================
   Toggle switch — pill style
   ============================================================ */
.uc-category-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 48px;
  width: 48px;
  height: 28px;
  min-height: 28px;
  background-color: #d1d5db;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border: none;
  padding: 0;
  flex-shrink: 0;
  scroll-margin: 8px;
  margin-top: 2px;
}

.uc-category-toggle::after {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  background-color: white;
  border-radius: 50%;
  top: 3px;
  left: 3px;
  transition: transform 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}

.uc-category-toggle.uc-active {
  background-color: var(--uc-button);
}

.uc-category-toggle.uc-active::after {
  transform: translateX(20px);
}

.uc-category-toggle:disabled {
  opacity: 0.7;
  cursor: default;
}

.uc-category-toggle:focus-visible {
  outline: 3px solid var(--uc-button);
  outline-offset: 2px;
}

/* ============================================================
   Button styles
   ============================================================ */
.uc-button {
  padding: 10px 20px;
  border-radius: calc(var(--uc-radius) - 2px);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: var(--uc-transition);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  user-select: none;
  scroll-margin: 8px;
  white-space: nowrap;
}

.uc-button:focus-visible {
  outline: 3px solid var(--uc-button);
  outline-offset: 2px;
}

.uc-button-primary {
  background-color: var(--uc-button);
  color: var(--uc-button-text);
}

.uc-button-primary:hover {
  opacity: 0.9;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
}

.uc-button-primary:active {
  opacity: 0.85;
}

.uc-button-secondary {
  background-color: var(--uc-button-secondary);
  color: var(--uc-button-secondary-text);
  border: 1px solid var(--uc-border);
}

.uc-button-secondary:hover {
  background-color: var(--uc-bg-secondary);
}

.uc-button-secondary:active {
  opacity: 0.85;
}

.uc-button-tertiary {
  background-color: transparent;
  color: var(--uc-button);
  text-decoration: underline;
  padding: 6px 0;
  min-height: auto;
}

.uc-button-tertiary:hover {
  opacity: 0.8;
}

/* Button group */
.uc-button-group {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin: 20px 0 0 0;
}

.uc-button-group.uc-vertical {
  flex-direction: column;
}

.uc-button-group.uc-vertical .uc-button {
  width: 100%;
}

/* ============================================================
   Banner title / description (card mode defaults)
   ============================================================ */
.uc-banner-title {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px 0;
  line-height: 1.3;
  color: var(--uc-text);
}

.uc-banner-description {
  font-size: 14px;
  color: var(--uc-text-secondary);
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.uc-banner-description a {
  color: var(--uc-button);
  text-decoration: underline;
}

/* ============================================================
   Privacy policy link (card mode)
   ============================================================ */
.uc-privacy-link {
  margin: 16px 0 0 0;
  text-align: center;
  font-size: 12px;
}

.uc-privacy-link a {
  color: var(--uc-button);
  text-decoration: none;
  font-weight: 500;
}

.uc-privacy-link a:hover {
  text-decoration: underline;
}

/* ============================================================
   Powered by attribution
   ============================================================ */
.uc-powered-by {
  margin: 12px 0 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--uc-border);
  text-align: center;
  font-size: 11px;
  color: var(--uc-text-secondary);
}

.uc-powered-by a {
  color: var(--uc-text-secondary);
  text-decoration: none;
  font-weight: 500;
}

.uc-powered-by a:hover {
  text-decoration: underline;
}

/* ============================================================
   RTL support
   ============================================================ */
.uc-banner[dir="rtl"],
.uc-modal[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

.uc-banner[dir="rtl"] .uc-category-toggle::after {
  left: auto;
  right: 3px;
}

.uc-banner[dir="rtl"] .uc-category-toggle.uc-active::after {
  transform: translateX(-20px);
}

.uc-modal[dir="rtl"] .uc-category-toggle::after {
  left: auto;
  right: 3px;
}

.uc-modal[dir="rtl"] .uc-category-toggle.uc-active::after {
  transform: translateX(-20px);
}

/* ============================================================
   Floating button
   ============================================================ */
.uc-floating-button {
  position: fixed;
  z-index: 9999998;
  min-width: 44px;
  min-height: 44px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: var(--uc-button);
  color: var(--uc-button-text);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  scroll-margin: 8px;
}

.uc-floating-button:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.uc-floating-button:focus-visible {
  outline: 3px solid var(--uc-button);
  outline-offset: 2px;
}

.uc-floating-button.uc-bottom-right { bottom: 20px; right: 20px; }
.uc-floating-button.uc-bottom-left  { bottom: 20px; left: 20px; }
.uc-floating-button.uc-top-right    { top: 20px; right: 20px; }
.uc-floating-button.uc-top-left     { top: 20px; left: 20px; }

/* ============================================================
   Accessibility
   ============================================================ */
.uc-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.uc-banner *:focus-visible,
.uc-modal *:focus-visible {
  outline: 3px solid var(--uc-button);
  outline-offset: 2px;
}

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 640px) {
  .uc-banner.uc-bottom,
  .uc-banner.uc-top {
    left: 10px;
    right: 10px;
    padding: 16px;
  }

  .uc-banner.uc-bar-bottom,
  .uc-banner.uc-bar-top {
    padding: 14px 16px;
  }

  .uc-banner.uc-bar-bottom .uc-banner-initial,
  .uc-banner.uc-bar-top .uc-banner-initial {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .uc-banner.uc-bar-bottom .uc-banner-actions,
  .uc-banner.uc-bar-top .uc-banner-actions {
    flex-wrap: wrap;
  }

  .uc-banner.uc-bar-bottom .uc-banner-actions .uc-button,
  .uc-banner.uc-bar-top .uc-banner-actions .uc-button {
    flex: 1;
    min-width: 0;
  }

  .uc-modal {
    width: 95%;
    max-height: 90vh;
  }

  .uc-modal-footer {
    flex-direction: column;
  }

  .uc-modal-footer .uc-button {
    width: 100%;
  }
}

/* ============================================================
   Animations
   ============================================================ */
@keyframes uc-slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes uc-slideUp {
  from { opacity: 0; transform: translateY(100%); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes uc-slideDown {
  from { opacity: 0; transform: translateY(-100%); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes uc-fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes uc-modalIn {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.95); }
  to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

/* ============================================================
   Print
   ============================================================ */
@media print {
  .uc-banner,
  .uc-banner-overlay,
  .uc-modal,
  .uc-modal-overlay,
  .uc-floating-button {
    display: none !important;
  }
}

/* ============================================================
   High contrast / forced-colors
   ============================================================ */
@media (prefers-contrast: more) {
  .uc-banner, .uc-modal { border: 2px solid var(--uc-border); }
  .uc-category-toggle { border: 2px solid var(--uc-border); }
  .uc-button { border: 2px solid currentColor; }
  *:focus-visible { outline-width: 4px; }
}

@media (forced-colors: active) {
  .uc-banner, .uc-modal { border: 1px solid CanvasText; }
  .uc-category-toggle { border: 1px solid CanvasText; forced-color-adjust: none; }
  .uc-category-toggle:focus-visible,
  .uc-button:focus-visible,
  .uc-floating-button:focus-visible { outline: 3px solid Highlight; outline-offset: 2px; }
  .uc-button-primary, .uc-button-secondary { forced-color-adjust: none; }
}

/* ============================================================
   Reduced motion
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  .uc-banner, .uc-modal, .uc-category-toggle, .uc-button {
    animation: none !important;
    transition: none !important;
  }
}
`;

/**
 * Injects banner styles into the document
 * Creates a style element and appends to head
 *
 * @param customCSS Optional custom CSS to append
 */
export function injectBannerStyles(customCSS?: string): void {
  if (typeof document === 'undefined') {
    return;
  }

  // Check if styles already injected
  const existingStyle = document.getElementById('uc-banner-styles');
  if (existingStyle) {
    return;
  }

  // Create style element
  const styleElement = document.createElement('style');
  styleElement.id = 'uc-banner-styles';
  styleElement.textContent = BANNER_STYLES;

  // Add custom CSS if provided
  if (customCSS) {
    styleElement.textContent += '\n' + customCSS;
  }

  // Inject into document head
  document.head.appendChild(styleElement);
}

/**
 * Removes banner styles from the document
 */
export function removeBannerStyles(): void {
  if (typeof document === 'undefined') {
    return;
  }

  const styleElement = document.getElementById('uc-banner-styles');
  if (styleElement) {
    styleElement.remove();
  }
}

/**
 * Updates CSS variables for theming on the banner element
 *
 * @param theme Theme variables
 * @param element Target element (defaults to first .uc-banner found)
 */
export function applyTheme(theme: Record<string, string>, element?: HTMLElement): void {
  if (typeof document === 'undefined') {
    return;
  }

  const target = element || document.querySelector('.uc-banner') as HTMLElement;
  if (!target) {
    // Fall back to :root if no banner rendered yet
    const root = document.documentElement;
    applyThemeToElement(theme, root);
    return;
  }

  applyThemeToElement(theme, target);
}

function applyThemeToElement(theme: Record<string, string>, el: HTMLElement): void {
  // Map theme object to CSS variables
  const mapping: Record<string, string> = {
    primaryColor: '--uc-primary',
    backgroundColor: '--uc-bg',
    textColor: '--uc-text',
    borderColor: '--uc-border',
    buttonColor: '--uc-button',
    buttonTextColor: '--uc-button-text',
    secondaryButtonColor: '--uc-button-secondary',
    secondaryButtonTextColor: '--uc-button-secondary-text',
    borderRadius: '--uc-radius',
  };

  for (const [themeKey, cssVar] of Object.entries(mapping)) {
    if (theme[themeKey]) {
      el.style.setProperty(cssVar, theme[themeKey]);
    }
  }
}
