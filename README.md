# Universal Cookie Consent

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](http://creativecommons.org/licenses/by/4.0/)
[![Coverage Status](https://img.shields.io/badge/coverage-100%25-brightgreen.svg)](./coverage)

A framework-agnostic, fully customizable cookie consent banner compliant with 20+ global privacy regulations.

## Features

- **Framework Agnostic** – Works with vanilla JS, React, Vue, Svelte, Angular, and more
- **47 Languages** – Built-in translations for global audiences
- **WCAG 2.2 Level AA** – Fully accessible to users with disabilities
- **20+ Regulations** – GDPR, CCPA/CPRA, LGPD, PIPL, POPIA, UK GDPR, PDPA, PIPA, APPI, DPDP, PIPEDA, and more
- **Lightweight** – No external dependencies for core functionality
- **Google Consent Mode v2** – Seamless integration with Google Analytics and ad platforms
- **IAB TCF v2.2** – Transparent and Consent Framework compliance
- **GPC Detection** – Respects Global Privacy Control signals
- **Fully Customizable** – Colors, fonts, categories, text, and behavior
- **Dark Mode** – Light/dark theme support out of the box
- **RTL Support** – Right-to-left language support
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

### Install from GitHub

Since this package is not yet published on npm, install directly from the repository:

```bash
# Clone the repo
git clone https://github.com/jjviscomi/universal-cookie-consent.git
cd universal-cookie-consent

# Install dependencies
npm install

# Build the library
npm run build
```

The built files will be in `packages/core/dist/`:

- `index.js` – ES module
- `index.cjs` – CommonJS module
- `index.iife.js` – Browser-ready IIFE (global `UniversalCookieConsent`)

### Install via npm (once published)

```bash
npm install universal-cookie-consent
```

### Usage with ES Modules

```javascript
import { CookieConsent } from 'universal-cookie-consent';

const consent = CookieConsent.create({
  position: 'bar-bottom',
  categories: [
    { id: 'necessary', label: 'Necessary', description: 'Essential cookies for basic site functionality.', required: true, enabled: true },
    { id: 'analytics', label: 'Analytics', description: 'Help us understand how visitors interact with our site.', required: false, enabled: false },
    { id: 'marketing', label: 'Marketing', description: 'Used to deliver relevant advertisements.', required: false, enabled: false },
  ],
  theme: {
    primaryColor: '#4338ca',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    buttonColor: '#4338ca',
    buttonTextColor: '#ffffff',
  },
  privacyPolicyUrl: 'https://example.com/privacy',
  onConsentChange: (state) => {
    console.log('Consent updated:', state.categories);
  },
});

await consent.init();
```

### Usage with Script Tag (IIFE)

Copy `packages/core/dist/index.iife.js` to your project, then:

```html
<script src="path/to/index.iife.js"></script>
<script>
  var consent = UniversalCookieConsent.CookieConsent.create({
    position: 'bar-bottom',
    categories: [
      { id: 'necessary', label: 'Necessary', description: 'Required for the site to work.', required: true, enabled: true },
      { id: 'analytics', label: 'Analytics', description: 'Helps us improve the site.', required: false, enabled: false },
    ],
    theme: {
      primaryColor: '#4338ca',
      backgroundColor: '#ffffff',
      textColor: '#1e293b',
    },
  });

  consent.init().then(function () {
    // Banner is now rendered (if required for the user's region)
    // To force the banner visible (e.g. for a demo or US users):
    consent.showBanner();
  });
</script>
```

### Usage with npm link (for local development)

If you're working on another project and want to use your local build:

```bash
# In the universal-cookie-consent directory
cd packages/core
npm link

# In your other project
npm link universal-cookie-consent
```

Then import normally:

```javascript
import { CookieConsent } from 'universal-cookie-consent';
```

## Configuration

```javascript
const consent = CookieConsent.create({
  // Position: 'bar-bottom' (default), 'bar-top', 'center', 'bottom-left', 'bottom-right'
  position: 'bar-bottom',

  // Cookie categories
  categories: [
    { id: 'necessary', label: 'Necessary', description: 'Required for the site to work.', required: true, enabled: true },
    { id: 'functional', label: 'Functional', description: 'Enhance user experience.', required: false, enabled: false },
    { id: 'analytics', label: 'Analytics', description: 'Help us understand usage.', required: false, enabled: false },
    { id: 'marketing', label: 'Marketing', description: 'Used for targeted advertising.', required: false, enabled: false },
  ],

  // Theme customization
  theme: {
    primaryColor: '#4338ca',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    borderColor: '#e2e8f0',
    buttonColor: '#4338ca',
    buttonTextColor: '#ffffff',
    secondaryButtonColor: '#f1f5f9',
    secondaryButtonTextColor: '#334155',
    borderRadius: '12px',
    darkMode: false,
  },

  // Translations (47 languages built in, or provide custom text)
  translations: {
    title: 'We value your privacy',
    description: 'We use cookies to enhance your browsing experience.',
    acceptAll: 'Accept All',
    rejectAll: 'Reject All',
    customise: 'Customise',
    savePreferences: 'Save Preferences',
    // ... see src/i18n/translations.ts for all keys
  },

  // Language (default: 'en')
  language: 'en',

  // Privacy policy link
  privacyPolicyUrl: 'https://example.com/privacy',

  // Region detection (auto-detects by default)
  autoDetectRegion: true,

  // Cookie storage options
  cookieName: '__uc_consent',
  consentExpiry: 365, // days
  cookieSameSite: 'Lax',

  // Google Consent Mode v2
  googleConsentMode: { enabled: true, dataLayerName: 'dataLayer' },

  // IAB TCF v2.2
  tcf: { enabled: false },

  // RTL support
  rtl: false,

  // Callbacks
  onConsentChange: (state) => console.log('Consent:', state),
  onBannerOpen: () => console.log('Banner opened'),
  onBannerClose: () => console.log('Banner closed'),
});

await consent.init();
```

## API

### `CookieConsent.create(config)` → `CookieConsent`

Factory method. Creates a new instance with the given configuration.

### `consent.init()` → `Promise<void>`

Initializes the consent manager. Detects the user's region, checks for saved consent, and renders the banner if required.

### `consent.showBanner()` / `consent.hideBanner()`

Manually show or hide the consent banner.

### `consent.acceptAll()` / `consent.rejectAll()`

Programmatically accept or reject all categories.

### `consent.getConsent()` → `ConsentState | null`

Returns the current consent state.

### `consent.isCategoryAllowed(categoryId)` → `boolean`

Checks whether a specific category has been consented to.

### `consent.on(event, handler)` → `() => void`

Registers an event listener. Events: `'updated'`, `'accepted'`, `'rejected'`, `'opened'`, `'closed'`. Returns an unsubscribe function.

### `consent.resetConsent()`

Clears saved consent and re-initializes the banner.

### `consent.showFloatingButton()` / `consent.hideFloatingButton()`

Shows/hides a floating button that lets users reopen the consent preferences.

### `consent.export()` / `consent.exportCSV()`

Exports the current consent state as JSON or CSV (for audit/compliance).

### `consent.destroy()`

Removes the banner and floating button from the DOM.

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

## Development

```bash
# Install dependencies
npm install

# Build the core library
npm run build

# Run unit tests (433 tests)
npm run test

# Run Playwright e2e tests (69 tests)
npm run test:e2e

# Type check
npm run typecheck

# Run the docs site locally
npm run docs:dev
```

## Documentation

For comprehensive documentation, examples, and API reference, visit:

https://jjviscomi.github.io/universal-cookie-consent

## IMPORTANT: DISCLAIMER

**THIS SOFTWARE IS PROVIDED "AS IS" AND DOES NOT CONSTITUTE LEGAL ADVICE.**

This software is a technical tool designed to help manage cookie consent. It is **NOT a substitute for professional legal counsel**. Joseph J. Viscomi and all contributors:

- Make **NO WARRANTY** that this software complies with any specific regulation
- Assume **NO LIABILITY** for the use or misuse of this software
- Do **NOT** provide legal advice or guarantee regulatory compliance

**You are SOLELY RESPONSIBLE** for ensuring your use of this software complies with all applicable laws. Consult with qualified legal counsel before deploying in production.

See [DISCLAIMER.md](./DISCLAIMER.md) for the full legal disclaimer.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## Code of Conduct

This project adheres to the Contributor Covenant. See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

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
