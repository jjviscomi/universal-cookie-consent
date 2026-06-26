import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://jjviscomi.github.io',
  base: '/universal-cookie-consent',
  integrations: [
    starlight({
      title: 'Universal Cookie Consent',
      description: 'A framework-agnostic cookie consent banner compliant with 20+ global privacy regulations',
      social: { github: 'https://github.com/jjviscomi/universal-cookie-consent' },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Introduction', slug: 'guides/introduction' },
            { label: 'Quick Start', slug: 'guides/quick-start' },
            { label: 'Configuration', slug: 'guides/configuration' },
            { label: 'Customization', slug: 'guides/customization' },
          ],
        },
        {
          label: 'Regulations',
          items: [
            { label: 'Overview', slug: 'regulations/overview' },
            { label: 'GDPR (EU)', slug: 'regulations/gdpr' },
            { label: 'CCPA/CPRA (California)', slug: 'regulations/ccpa-cpra' },
            { label: 'LGPD (Brazil)', slug: 'regulations/lgpd' },
            { label: 'PIPL (China)', slug: 'regulations/pipl' },
            { label: 'Other Regulations', slug: 'regulations/other' },
          ],
        },
        {
          label: 'API Reference',
          items: [
            { label: 'CookieConsent', slug: 'api/cookie-consent' },
            { label: 'Configuration Options', slug: 'api/configuration' },
            { label: 'Events', slug: 'api/events' },
            { label: 'Integrations', slug: 'api/integrations' },
          ],
        },
        {
          label: 'Legal',
          items: [
            { label: 'Disclaimer', slug: 'legal/disclaimer' },
            { label: 'License', slug: 'legal/license' },
          ],
        },
      ],
      customCss: [],
      editLink: {
        baseUrl: 'https://github.com/jjviscomi/universal-cookie-consent/edit/main/packages/docs/',
      },
    }),
  ],
});
