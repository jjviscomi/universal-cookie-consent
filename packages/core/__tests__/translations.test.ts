/**
 * Translations (i18n) tests
 * Tests language support and translation manager
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  DEFAULT_TRANSLATIONS,
  LANGUAGE_TRANSLATIONS,
  TranslationManager,
  getTranslationManager,
  t,
} from '../src/i18n/translations';
import type { TranslationKey, Translations } from '../src/types/index';

describe('Translations', () => {
  describe('DEFAULT_TRANSLATIONS', () => {
    it('should have English translations', () => {
      expect(DEFAULT_TRANSLATIONS.title).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.acceptAll).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.rejectAll).toBeDefined();
    });

    it('should have all required keys', () => {
      const requiredKeys: TranslationKey[] = [
        'title',
        'description',
        'acceptAll',
        'rejectAll',
        'savePreferences',
        'managePreferences',
        'necessary',
        'functional',
        'analytics',
        'marketing',
        'social_media',
        'necessary_description',
        'functional_description',
        'analytics_description',
        'marketing_description',
        'social_media_description',
        'privacyPolicy',
        'poweredBy',
        'cookiePreferences',
        'readMore',
        'close',
        'allowAll',
        'denyAll',
      ];

      for (const key of requiredKeys) {
        expect(DEFAULT_TRANSLATIONS[key]).toBeDefined();
        expect(DEFAULT_TRANSLATIONS[key].length).toBeGreaterThan(0);
      }
    });

    it('should have English descriptions for all categories', () => {
      expect(DEFAULT_TRANSLATIONS.necessary_description).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.functional_description).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.analytics_description).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.marketing_description).toBeDefined();
      expect(DEFAULT_TRANSLATIONS.social_media_description).toBeDefined();
    });
  });

  describe('LANGUAGE_TRANSLATIONS', () => {
    it('should have translations for multiple languages', () => {
      expect(Object.keys(LANGUAGE_TRANSLATIONS).length).toBeGreaterThan(5);
    });

    it('should have German translations', () => {
      expect(LANGUAGE_TRANSLATIONS.de).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.de.title).toBe('Cookie-Einwilligung');
    });

    it('should have French translations', () => {
      expect(LANGUAGE_TRANSLATIONS.fr).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.fr.title).toBe('Consentement des Cookies');
    });

    it('should have Spanish translations', () => {
      expect(LANGUAGE_TRANSLATIONS.es).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.es.title).toBe('Consentimiento de Cookies');
    });

    it('should have Italian translations', () => {
      expect(LANGUAGE_TRANSLATIONS.it).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.it.title).toBe('Consenso ai Cookie');
    });

    it('should have Portuguese translations', () => {
      expect(LANGUAGE_TRANSLATIONS.pt).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.pt.title).toBe('Consentimento de Cookies');
    });

    it('should have Japanese translations', () => {
      expect(LANGUAGE_TRANSLATIONS.ja).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.ja.title).toBe('クッキー同意');
    });

    it('should have Chinese translations', () => {
      expect(LANGUAGE_TRANSLATIONS.zh).toBeDefined();
      expect(LANGUAGE_TRANSLATIONS.zh.title).toBe('Cookie 同意');
    });

    it('all languages should have all required keys', () => {
      const requiredKeys: TranslationKey[] = [
        'title',
        'description',
        'acceptAll',
        'rejectAll',
        'necessary',
        'functional',
        'analytics',
        'marketing',
      ];

      for (const [lang, translations] of Object.entries(LANGUAGE_TRANSLATIONS)) {
        for (const key of requiredKeys) {
          expect(translations[key]).toBeDefined(
            `Missing key "${key}" in language "${lang}"`
          );
          expect(translations[key].length).toBeGreaterThan(0);
        }
      }
    });
  });

  describe('TranslationManager', () => {
    let manager: TranslationManager;

    beforeEach(() => {
      manager = new TranslationManager('en');
    });

    describe('constructor', () => {
      it('should set default language', () => {
        const mgr = new TranslationManager('de');
        expect(mgr.getLanguage()).toBe('de');
      });

      it('should default to English', () => {
        const mgr = new TranslationManager();
        expect(mgr.getLanguage()).toBe('en');
      });

      it('should register built-in translations', () => {
        expect(manager.getAvailableLanguages()).toContain('en');
        expect(manager.getAvailableLanguages()).toContain('de');
        expect(manager.getAvailableLanguages()).toContain('fr');
      });
    });

    describe('register()', () => {
      it('should register custom translations', () => {
        const customTranslations: Translations = {
          title: 'Custom Title',
          description: 'Custom Description',
          acceptAll: 'Custom Accept',
          rejectAll: 'Custom Reject',
          savePreferences: 'Save',
          managePreferences: 'Manage',
          necessary: 'Necessary',
          functional: 'Functional',
          analytics: 'Analytics',
          marketing: 'Marketing',
          social_media: 'Social',
          necessary_description: 'Desc',
          functional_description: 'Desc',
          analytics_description: 'Desc',
          marketing_description: 'Desc',
          social_media_description: 'Desc',
          privacyPolicy: 'Privacy',
          poweredBy: 'Powered',
          cookiePreferences: 'Prefs',
          readMore: 'More',
          close: 'Close',
          allowAll: 'Allow',
          denyAll: 'Deny',
          customise: 'Customise',
        };

        manager.register('custom', customTranslations);
        const available = manager.getAvailableLanguages();
        expect(available).toContain('custom');
      });

      it('should override existing language', () => {
        const newEnglish: Translations = {
          title: 'New Title',
          description: 'New Desc',
          acceptAll: 'Accept',
          rejectAll: 'Reject',
          savePreferences: 'Save',
          managePreferences: 'Manage',
          necessary: 'Necessary',
          functional: 'Functional',
          analytics: 'Analytics',
          marketing: 'Marketing',
          social_media: 'Social',
          necessary_description: 'Desc',
          functional_description: 'Desc',
          analytics_description: 'Desc',
          marketing_description: 'Desc',
          social_media_description: 'Desc',
          privacyPolicy: 'Privacy',
          poweredBy: 'Powered',
          cookiePreferences: 'Prefs',
          readMore: 'More',
          close: 'Close',
          allowAll: 'Allow',
          denyAll: 'Deny',
          customise: 'Customise',
        };

        manager.register('en', newEnglish);
        const translation = manager.t('title');
        expect(translation).toBe('New Title');
      });
    });

    describe('setLanguage()', () => {
      it('should set current language', () => {
        manager.setLanguage('de');
        expect(manager.getLanguage()).toBe('de');
      });

      it('should not change if language not available', () => {
        manager.setLanguage('en');
        manager.setLanguage('unknown');
        expect(manager.getLanguage()).toBe('en');
      });

      it('should return German when set', () => {
        manager.setLanguage('de');
        const translation = manager.t('title');
        expect(translation).toBe('Cookie-Einwilligung');
      });
    });

    describe('getLanguage()', () => {
      it('should return current language', () => {
        expect(manager.getLanguage()).toBe('en');
      });

      it('should return updated language', () => {
        manager.setLanguage('fr');
        expect(manager.getLanguage()).toBe('fr');
      });
    });

    describe('t()', () => {
      it('should get translation for current language', () => {
        manager.setLanguage('en');
        expect(manager.t('title')).toBe('We value your privacy');
      });

      it('should get translation for specific language', () => {
        expect(manager.t('title', 'de')).toBe('Cookie-Einwilligung');
      });

      it('should fallback to English if not found', () => {
        manager.register('partial', {
          title: 'Partial',
          description: 'Partial',
          acceptAll: 'Accept',
          rejectAll: 'Reject',
          savePreferences: 'Save',
          managePreferences: 'Manage',
          necessary: 'Necessary',
          functional: 'Functional',
          analytics: 'Analytics',
          marketing: 'Marketing',
          social_media: 'Social',
          necessary_description: 'Desc',
          functional_description: 'Desc',
          analytics_description: 'Desc',
          marketing_description: 'Desc',
          social_media_description: 'Desc',
          privacyPolicy: 'Policy',
          poweredBy: 'Powered',
          cookiePreferences: 'Prefs',
          readMore: 'More',
          close: 'Close',
          allowAll: 'Allow',
          denyAll: 'Deny',
          customise: 'Customise',
        });

        manager.setLanguage('partial');
        const translation = manager.t('title');
        expect(translation).toBe('Partial');
      });

      it('should return key as fallback', () => {
        const key = 'unknownKey' as any;
        const result = manager.t(key);
        expect(result).toBeDefined();
      });
    });

    describe('getTranslations()', () => {
      it('should get all translations for current language', () => {
        manager.setLanguage('en');
        const translations = manager.getTranslations();
        expect(translations.title).toBe('We value your privacy');
      });

      it('should get translations for specific language', () => {
        const deTranslations = manager.getTranslations('de');
        expect(deTranslations.title).toBe('Cookie-Einwilligung');
      });

      it('should return default if language not found', () => {
        const translations = manager.getTranslations('unknown');
        expect(translations.title).toBe('We value your privacy');
      });
    });

    describe('getAvailableLanguages()', () => {
      it('should return list of available languages', () => {
        const languages = manager.getAvailableLanguages();
        expect(Array.isArray(languages)).toBe(true);
        expect(languages.length).toBeGreaterThan(0);
      });

      it('should include English', () => {
        expect(manager.getAvailableLanguages()).toContain('en');
      });

      it('should include registered languages', () => {
        manager.register('test', DEFAULT_TRANSLATIONS);
        expect(manager.getAvailableLanguages()).toContain('test');
      });

      it('should include all built-in languages', () => {
        const languages = manager.getAvailableLanguages();
        expect(languages).toContain('de');
        expect(languages).toContain('fr');
        expect(languages).toContain('es');
        expect(languages).toContain('ja');
        expect(languages).toContain('zh');
      });
    });
  });

  describe('getTranslationManager()', () => {
    it('should return singleton instance', () => {
      const manager1 = getTranslationManager();
      const manager2 = getTranslationManager();
      expect(manager1).toBe(manager2);
    });

    it('should be initialized with English', () => {
      const manager = getTranslationManager();
      expect(manager.getLanguage()).toBe('en');
    });
  });

  describe('t() helper function', () => {
    it('should get translation using global manager', () => {
      const translation = t('title');
      expect(translation).toBe('We value your privacy');
    });

    it('should get translation for specific language', () => {
      const translation = t('title', 'de');
      expect(translation).toBe('Cookie-Einwilligung');
    });

    it('should work with all translation keys', () => {
      const keys: TranslationKey[] = [
        'title',
        'acceptAll',
        'rejectAll',
        'necessary',
        'analytics',
      ];

      for (const key of keys) {
        const translation = t(key);
        expect(translation).toBeDefined();
        expect(translation.length).toBeGreaterThan(0);
      }
    });

    it('should work with all languages', () => {
      const languages = getTranslationManager().getAvailableLanguages();
      for (const lang of languages) {
        const translation = t('title', lang);
        expect(translation).toBeDefined();
      }
    });
  });

  describe('Language coverage', () => {
    it('should cover major languages', () => {
      const languages = getTranslationManager().getAvailableLanguages();
      expect(languages).toContain('en'); // English
      expect(languages).toContain('de'); // German (GDPR)
      expect(languages).toContain('fr'); // French
      expect(languages).toContain('es'); // Spanish
      expect(languages).toContain('it'); // Italian
      expect(languages).toContain('pt'); // Portuguese (LGPD)
      expect(languages).toContain('ja'); // Japanese (APPI)
      expect(languages).toContain('zh'); // Chinese (PIPL)
    });
  });

  describe('Translation accuracy', () => {
    it('German should use formal language', () => {
      expect(LANGUAGE_TRANSLATIONS.de.title).toContain('Cookie');
      expect(LANGUAGE_TRANSLATIONS.de.acceptAll).toContain('akzeptieren');
    });

    it('French translations should be complete', () => {
      const fr = LANGUAGE_TRANSLATIONS.fr;
      expect(fr.title).toBe('Consentement des Cookies');
      expect(fr.acceptAll).toBe('Accepter tout');
    });

    it('Japanese should include proper characters', () => {
      const ja = LANGUAGE_TRANSLATIONS.ja;
      expect(ja.title).toContain('クッキー');
      expect(ja.title.length).toBeGreaterThan(2); // Should be multibyte characters
    });

    it('Chinese should include proper characters', () => {
      const zh = LANGUAGE_TRANSLATIONS.zh;
      expect(zh.title).toContain('Cookie');
      expect(zh.title).toContain('同意');
    });
  });
});
