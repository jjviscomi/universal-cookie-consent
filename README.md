# Universal Cookie Consent

[![npm version](https://img.shields.io/npm/v/universal-cookie-consent.svg)](https://www.npmjs.com/package/universal-cookie-consent)
[![Build Status](https://github.com/jjviscomi/universal-cookie-consent/actions/workflows/test.yml/badge.svg)](https://github.com/jjviscomi/universal-cookie-consent/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](http://creativecommons.org/licenses/by/4.0/)
[![Coverage Status](https://img.shields.io/badge/coverage-100%25-brightgreen.svg)](./coverage)
[![Bundle Size](https://img.shields.io/badge/gzip-<15KB-blue.svg)](./packages/core)

A framework-agnostic, fully customizable cookie consent banner compliant with 20+ global privacy regulations.

## Features

- **Framework Agnostic** – Works with vanilla JS, React, Vue, Svelte, Angular, and more
- **47 Languages** – Built-in translations for global audiences
- **WCAG 2.2 Level AA** – Fully accessible to users with disabilities
- **20+ Regulations** – GDPR, CCPA/CPRA, LGPD, PIPL, POPIA, UK GDPR, PDPA, PIPA, APPI, DPDP, PIPEDA, and more
- **Lightweight** – < 15KB gzip, optimized for performance
- **Google Consent Mode v2** – Seamless integration with Google Analytics and ad platforms
- **IAB TCF v2.2** – Transparent and Consent Framework compliance
- **GPC Detection** – Respects Global Privacy Control signals
- **Fully Customizable** – Colors, fonts, categories, text, and behavior
- **Dark Mode** – Light/dark theme support out of the box
- **RTL Support** – Right-to-left language support
- **CSP Compatible** – No inline styles, works with Content Security Policy
- **TypeScript First** – Full type definitions included
- **100% Test Coverage** – Unit and E2E tests included
- **Open Source** – MIT license (code) + CC BY 4.0 (documentation)

## Supported Regulations

| Regulation | Region | Supported |
|-----------|--------|-----------|
| GDPR | EU/EEA | ✓ |
| UK GDPR | United Kingdom | ✓ |
| CCPA | California, USA | ✓ |
| CPRA | California, USA | ✓ |
| LGPD | Brazil | ✓ |
| PIPL | China | ✓ |
| POPIA | South Africa | ✓ |
| PDPA | Singapore | ✓ |
| PIPA | Australia | ✓ |
| APPI | Japan | ✓ |
| DPDP | India | ✓ |
| PIPEDA | Canada | ✓ |
| NDB | Norway | ✓ |
| GDPR (CH) | Switzerland | ✓ |
| OPAL | France | ✓ |
| EDPB 05/2020 | EU Guidelines | ✓ |
| Turkish DPA | Turkey | ✓ |
| Israeli Privacy Law | Israel | ✓ |
| Dubai DPA | UAE | ✓ |
| NIS Regulations | Netherlands | ✓ |

## Quick Start

### NPM

```bash
npm install universal-cookie-consent
```

```javascript
import { CookieConsent } from 'universal-cookie-consent';

const consent = new CookieConsent({
  regions: ['US', 'EU'],
  categories: {
    necessary: { label: 'Necessary', required: true },
    analytics: { label: 'Analytics' },
    marketing: { label: 'Marketing' },
  },
});

consent.mount('#consent-container');
```

### Script Tag

```html
<script src="https://cdn.jsdelivr.net/npm/universal-cookie-consent@latest/dist/index.umd.js"></script>
<script>
  const consent = new window.CookieConsent({
    regions: ['US'],
    primaryColor: '#007bff',
  });
  consent.mount('#consent-banner');
</script>
```

### ES Module

```html
<script type="module">
  import { CookieConsent } from 'https://cdn.jsdelivr.net/npm/universal-cookie-consent@latest/dist/index.es.js';

  const consent = new CookieConsent({
    regions: ['EU'],
    cookieName: 'cookie_consent',
  });

  consent.mount('#consent-banner');
</script>
```

## Configuration Example

```javascript
const consent = new CookieConsent({
  // Supported regions (auto-detect from timezone or set explicitly)
  regions: ['EU', 'US', 'BR'],

  // Customizable categories
  categories: {
    necessary: {
      label: 'Necessary Cookies',
      description: 'Required for site functionality',
      required: true,
    },
    functional: {
      label: 'Functional Cookies',
      description: 'Enhance user experience',
      required: false,
    },
    analytics: {
      label: 'Analytics Cookies',
      description: 'Help us understand how you use our site',
      required: false,
    },
    marketing: {
      label: 'Marketing Cookies',
      description: 'Used for targeted advertising',
      required: false,
    },
    social: {
      label: 'Social Media Cookies',
      description: 'Enable social media features',
      required: false,
    },
  },

  // Customizable colors and theme
  primaryColor: '#007bff',
  accentColor: '#6c757d',
  textColor: '#333333',
  backgroundColor: '#ffffff',

  // Localization (English included by default)
  language: 'en', // or auto-detect

  // Cookie storage options
  cookieName: 'cookie_consent',
  cookieExpiry: 12, // months

  // Google Consent Mode v2
  enableGoogleConsentMode: true,
  googleClientId: 'G-XXXXXXXXXX',

  // IAB TCF v2.2
  enableIABTCF: true,

  // GPC Detection
  respectGlobalPrivacyControl: true,

  // UI customization
  position: 'bottom', // 'bottom', 'top', 'center'
  animationDuration: 300,

  // Callbacks
  onConsentChange: (preferences) => {
    console.log('Consent updated:', preferences);
  },
  onBannerMount: () => {
    console.log('Banner mounted');
  },
});

consent.mount('#app');
```

## 47 Supported Languages

Arabic, Afrikaans, Armenian, Belarusian, Bulgarian, Bengali, Bosnian, Catalan, Czech, Welsh, Danish, German, Greek, English, Esperanto, Spanish, Estonian, Basque, Finnish, Faroese, French, Frisian, Irish, Gaelic, Galician, Hebrew, Hindi, Croatian, Hungarian, Armenian, Indonesian, Icelandic, Italian, Japanese, Georgian, Kazakh, Korean, Kurdish, Latvian, Lithuanian, Luxembourgish, Macedonian, Malay, Marathi, Maltese, Norwegian, Dutch, Punjabi, Polish, Portuguese, Quechua, Romanian, Russian, Slovak, Slovenian, Swedish, Swahili, Tamil, Telugu, Tajik, Thai, Turkish, Turkmen, Ukrainian, Urdu, Uzbek, Vietnamese, Yiddish, Chinese (Simplified), Chinese (Traditional).

## Accessibility (WCAG 2.2 Level AA)

- Full keyboard navigation support
- Screen reader friendly with ARIA labels
- High contrast text for readability
- Focus management and indicators
- Semantic HTML structure

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Latest 2 versions |
| Firefox | Latest 2 versions |
| Safari | Latest 2 versions |
| Edge | Latest 2 versions |
| Mobile Safari | Latest 2 versions |
| Chrome Mobile | Latest 2 versions |

## Google Consent Mode v2 Integration

Automatically syncs with Google's consent mode for analytics and advertising:

```javascript
const consent = new CookieConsent({
  enableGoogleConsentMode: true,
  googleClientId: 'G-XXXXXXXXXX',
});
```

This ensures your Google Analytics and ads respect user consent preferences.

## IAB TCF v2.2 Compliance

Full support for the Interactive Advertising Bureau's Transparency & Consent Framework:

```javascript
const consent = new CookieConsent({
  enableIABTCF: true,
});
```

## Bundle Size

- **Minified:** ~14.2KB
- **Gzip:** ~5.8KB
- **No external dependencies** for core functionality
- Optional integrations available for advanced features

## Documentation

For comprehensive documentation, examples, and API reference, visit:

- **Main Docs:** https://jjviscomi.github.io/universal-cookie-consent
- **API Reference:** https://jjviscomi.github.io/universal-cookie-consent/docs/api
- **Configuration Guide:** https://jjviscomi.github.io/universal-cookie-consent/docs/configuration
- **Examples:** https://jjviscomi.github.io/universal-cookie-consent/docs/examples
- **Regulations Guide:** https://jjviscomi.github.io/universal-cookie-consent/docs/regulations

## IMPORTANT: DISCLAIMER

**THIS SOFTWARE IS PROVIDED "AS IS" AND DOES NOT CONSTITUTE LEGAL ADVICE.**

This software is a technical tool designed to help manage cookie consent. It is **NOT a substitute for professional legal counsel**. Joseph J. Viscomi and all contributors:

- Make **NO WARRANTY** that this software complies with any specific regulation
- Assume **NO LIABILITY** for the use or misuse of this software
- Do **NOT** provide legal advice or guarantee regulatory compliance

**You are SOLELY RESPONSIBLE** for:
- Ensuring your use of this software complies with all applicable laws
- Obtaining legal counsel in your jurisdiction
- Verifying compliance with regulations relevant to your use case
- Keeping your privacy policies and disclosures up-to-date
- Implementing additional measures required by law

The privacy regulatory landscape is constantly evolving. You must independently verify that your implementation meets your jurisdiction's requirements. Consult with qualified legal counsel before deploying this software in a production environment.

See [DISCLAIMER.md](./DISCLAIMER.md) for the full legal disclaimer.

## Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on:
- Reporting bugs
- Suggesting features
- Development setup
- Submitting pull requests
- Adding translations

## Code of Conduct

This project adheres to the Contributor Covenant. See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) for details.

## Security

For security issues, please see [SECURITY.md](./SECURITY.md). Do not open public issues for security vulnerabilities.

## License

- **Source Code:** MIT License – See [LICENSE](./LICENSE)
- **Documentation:** Creative Commons Attribution 4.0 International – See [LICENSE-DOCS](./LICENSE-DOCS)

Copyright © 2026 Joseph J. Viscomi

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history and release notes.

## Support

- **Issues:** [GitHub Issues](https://github.com/jjviscomi/universal-cookie-consent/issues)
- **Discussions:** [GitHub Discussions](https://github.com/jjviscomi/universal-cookie-consent/discussions)
- **Email:** jjviscomi@gmail.com
