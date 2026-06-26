/**
 * Floating consent preferences button
 * Small persistent button to re-open cookie preferences
 */

/**
 * Floating button for reopening consent preferences
 */
export class FloatingConsentButton {
  private buttonElement: HTMLElement | null = null;
  private position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' =
    'bottom-right';
  private label: string = 'Cookie Preferences';
  private onClick: (() => void) | null = null;
  private visible: boolean = true;

  /**
   * Creates a floating button instance
   *
   * @param options Button options
   */
  constructor(options?: {
    position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
    label?: string;
    onClick?: () => void;
  }) {
    if (options?.position) {
      this.position = options.position;
    }

    if (options?.label) {
      this.label = options.label;
    }

    if (options?.onClick) {
      this.onClick = options.onClick;
    }
  }

  /**
   * Renders the floating button with WCAG 2.2 compliance
   * Ensures minimum target size (44x44px) and proper focus handling
   */
  public render(): void {
    if (this.buttonElement) {
      return;
    }

    if (typeof document === 'undefined') {
      return;
    }

    // Create button element
    this.buttonElement = document.createElement('button');
    this.buttonElement.className = `uc-floating-button uc-${this.position}`;
    this.buttonElement.setAttribute('aria-label', this.label);
    this.buttonElement.setAttribute('title', this.label);
    this.buttonElement.setAttribute('type', 'button');
    this.buttonElement.innerHTML = '🍪';

    // Add click handler
    this.buttonElement.addEventListener('click', () => this.handleClick());

    // Add focus management to ensure not obscured
    this.buttonElement.addEventListener('focus', () => {
      if (this.buttonElement) {
        this.buttonElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest'
        });
      }
    });

    // Append to body
    document.body.appendChild(this.buttonElement);
  }

  /**
   * Shows the button
   */
  public show(): void {
    this.visible = true;

    if (this.buttonElement) {
      this.buttonElement.style.display = '';
    }
  }

  /**
   * Hides the button
   */
  public hide(): void {
    this.visible = false;

    if (this.buttonElement) {
      this.buttonElement.style.display = 'none';
    }
  }

  /**
   * Toggles button visibility
   */
  public toggle(): void {
    if (this.visible) {
      this.hide();
    } else {
      this.show();
    }
  }

  /**
   * Sets button position
   *
   * @param position New position
   */
  public setPosition(position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'): void {
    this.position = position;

    if (this.buttonElement) {
      // Remove old position classes
      this.buttonElement.classList.remove('uc-bottom-left', 'uc-bottom-right', 'uc-top-left', 'uc-top-right');

      // Add new position class
      this.buttonElement.classList.add(`uc-${position}`);
    }
  }

  /**
   * Sets button label
   *
   * @param label New label
   */
  public setLabel(label: string): void {
    this.label = label;

    if (this.buttonElement) {
      this.buttonElement.setAttribute('aria-label', label);
      this.buttonElement.setAttribute('title', label);
    }
  }

  /**
   * Sets click handler
   *
   * @param handler Click handler function
   */
  public setOnClick(handler: () => void): void {
    this.onClick = handler;
  }

  /**
   * Handles button click
   */
  private handleClick(): void {
    if (this.onClick) {
      this.onClick();
    }
  }

  /**
   * Destroys the button and removes from DOM
   */
  public destroy(): void {
    if (this.buttonElement) {
      this.buttonElement.remove();
      this.buttonElement = null;
    }

    this.onClick = null;
  }

  /**
   * Checks if button is visible
   *
   * @returns True if visible
   */
  public isVisible(): boolean {
    return this.visible;
  }

  /**
   * Gets button element
   *
   * @returns Button DOM element or null
   */
  public getElement(): HTMLElement | null {
    return this.buttonElement;
  }
}
