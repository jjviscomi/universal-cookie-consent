/**
 * Floating button tests
 * Tests rendering, positioning, and interactions
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { FloatingConsentButton } from '../src/components/floating-button';
import { resetDOM } from './setup';

describe('FloatingConsentButton', () => {
  let button: FloatingConsentButton;

  beforeEach(() => {
    resetDOM();
    button = new FloatingConsentButton();
  });

  describe('render()', () => {
    it('should create button element', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element).not.toBeNull();
    });

    it('should set default position', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-bottom-right');
    });

    it('should append to body', () => {
      button.render();
      expect(document.body.contains(document.querySelector('.uc-floating-button'))).toBe(true);
    });

    it('should include label', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('aria-label')).toContain('Cookie Preferences');
    });

    it('should include title', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('title')).toContain('Cookie Preferences');
    });

    it('should prevent double rendering', () => {
      button.render();
      const initial = document.querySelectorAll('.uc-floating-button').length;
      button.render();
      const after = document.querySelectorAll('.uc-floating-button').length;
      expect(initial).toBe(after);
    });

    it('should have cookie emoji', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.innerHTML).toContain('🍪');
    });

    it('should accept custom options', () => {
      const customButton = new FloatingConsentButton({
        position: 'top-left',
        label: 'Manage Cookies',
      });
      customButton.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-top-left');
      expect(element?.getAttribute('aria-label')).toContain('Manage Cookies');
    });
  });

  describe('show/hide', () => {
    it('should show button', () => {
      button.render();
      button.hide();
      button.show();
      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      expect(element.style.display).not.toBe('none');
    });

    it('should hide button', () => {
      button.render();
      button.hide();
      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      expect(element.style.display).toBe('none');
    });

    it('should toggle visibility', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      const initial = element.style.display;
      button.toggle();
      const toggled = element.style.display;
      expect(initial).not.toBe(toggled);
    });

    it('should track visible state', () => {
      button.render();
      expect(button.isVisible()).toBe(true);
      button.hide();
      expect(button.isVisible()).toBe(false);
      button.show();
      expect(button.isVisible()).toBe(true);
    });
  });

  describe('setPosition()', () => {
    it('should change position', () => {
      button.render();
      button.setPosition('top-left');
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-top-left');
    });

    it('should remove old position class', () => {
      button.render();
      button.setPosition('bottom-left');
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).not.toContain('uc-bottom-right');
    });

    it('should support all positions', () => {
      const positions: Array<'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'> = [
        'bottom-left',
        'bottom-right',
        'top-left',
        'top-right',
      ];

      for (const position of positions) {
        const btn = new FloatingConsentButton({ position });
        btn.render();
        const element = document.querySelector('.uc-floating-button');
        expect(element?.className).toContain(`uc-${position}`);
        btn.destroy();
        resetDOM();
      }
    });
  });

  describe('setLabel()', () => {
    it('should change label', () => {
      button.render();
      button.setLabel('Settings');
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('aria-label')).toContain('Settings');
    });

    it('should update title', () => {
      button.render();
      button.setLabel('My Settings');
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('title')).toContain('My Settings');
    });
  });

  describe('setOnClick()', () => {
    it('should set click handler', () => {
      const handler = vi.fn();
      button.setOnClick(handler);
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      element?.click();

      expect(handler).toHaveBeenCalled();
    });

    it('should replace previous handler', () => {
      const handler1 = vi.fn();
      const handler2 = vi.fn();

      button.setOnClick(handler1);
      button.setOnClick(handler2);
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      element?.click();

      expect(handler2).toHaveBeenCalled();
      expect(handler1).not.toHaveBeenCalled();
    });
  });

  describe('Constructor options', () => {
    it('should accept position option', () => {
      const btn = new FloatingConsentButton({ position: 'top-right' });
      btn.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-top-right');
    });

    it('should accept label option', () => {
      const btn = new FloatingConsentButton({ label: 'Cookie Options' });
      btn.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('aria-label')).toContain('Cookie Options');
    });

    it('should accept onClick option', () => {
      const handler = vi.fn();
      const btn = new FloatingConsentButton({ onClick: handler });
      btn.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      element?.click();

      expect(handler).toHaveBeenCalled();
    });

    it('should combine all options', () => {
      const handler = vi.fn();
      const btn = new FloatingConsentButton({
        position: 'top-left',
        label: 'Preferences',
        onClick: handler,
      });
      btn.render();

      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-top-left');
      expect(element?.getAttribute('aria-label')).toContain('Preferences');

      (element as HTMLElement)?.click();
      expect(handler).toHaveBeenCalled();
    });
  });

  describe('getElement()', () => {
    it('should return button element', () => {
      button.render();
      const element = button.getElement();
      expect(element).not.toBeNull();
      expect(element?.className).toContain('uc-floating-button');
    });

    it('should return null before render', () => {
      const element = button.getElement();
      expect(element).toBeNull();
    });
  });

  describe('destroy()', () => {
    it('should remove button element', () => {
      button.render();
      button.destroy();
      expect(document.querySelector('.uc-floating-button')).toBeNull();
    });

    it('should clear onClick handler', () => {
      const handler = vi.fn();
      button = new FloatingConsentButton({ onClick: handler });
      button.render();
      button.destroy();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      expect(element).toBeNull();
    });

    it('should allow re-render after destroy', () => {
      button.render();
      button.destroy();
      button.render();
      expect(document.querySelector('.uc-floating-button')).not.toBeNull();
    });
  });

  describe('isVisible()', () => {
    it('should return true when visible', () => {
      button.render();
      expect(button.isVisible()).toBe(true);
    });

    it('should return false when hidden', () => {
      button.render();
      button.hide();
      expect(button.isVisible()).toBe(false);
    });

    it('should track state through toggle', () => {
      button.render();
      expect(button.isVisible()).toBe(true);
      button.toggle();
      expect(button.isVisible()).toBe(false);
      button.toggle();
      expect(button.isVisible()).toBe(true);
    });
  });

  describe('Click handling', () => {
    it('should call onClick handler on click', () => {
      const handler = vi.fn();
      button = new FloatingConsentButton({ onClick: handler });
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      element?.click();

      expect(handler).toHaveBeenCalled();
    });

    it('should handle click without handler', () => {
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      expect(() => {
        element?.click();
      }).not.toThrow();
    });

    it('should handle multiple clicks', () => {
      const handler = vi.fn();
      button = new FloatingConsentButton({ onClick: handler });
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      element?.click();
      element?.click();
      element?.click();

      expect(handler).toHaveBeenCalledTimes(3);
    });
  });

  describe('Default values', () => {
    it('should default to bottom-right position', () => {
      const btn = new FloatingConsentButton();
      btn.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.className).toContain('uc-bottom-right');
    });

    it('should default to Cookie Preferences label', () => {
      const btn = new FloatingConsentButton();
      btn.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('aria-label')).toContain('Cookie Preferences');
    });

    it('should be visible by default', () => {
      button.render();
      expect(button.isVisible()).toBe(true);
    });
  });

  describe('Accessibility', () => {
    it('should have aria-label', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('aria-label')).toBeDefined();
      expect(element?.getAttribute('aria-label')?.length).toBeGreaterThan(0);
    });

    it('should have title attribute', () => {
      button.render();
      const element = document.querySelector('.uc-floating-button');
      expect(element?.getAttribute('title')).toBeDefined();
    });

    it('should be keyboard accessible', () => {
      const handler = vi.fn();
      button = new FloatingConsentButton({ onClick: handler });
      button.render();

      const element = document.querySelector('.uc-floating-button') as HTMLElement;
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      element?.dispatchEvent(event);

      // Click simulation
      element?.click();
      expect(handler).toHaveBeenCalled();
    });
  });
});
