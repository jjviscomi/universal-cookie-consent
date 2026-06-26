import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3199',
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npx serve . -l 3199 --no-clipboard',
    port: 3199,
    reuseExistingServer: !process.env.CI,
  },
});
