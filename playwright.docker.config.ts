import { defineConfig } from '@playwright/test';
import local from './playwright.config';

// EnvironmentConfig.ts checks this during import, even for unrelated suites.
// The public demo is a fallback. A runtime value always takes priority.
process.env.thinking_baseURL ||= 'https://thinking-tester-contact-list.herokuapp.com';

export default defineConfig({
  ...local,
  testDir: process.env.PW_LAB === '1' ? './docker' : local.testDir,
  workers: 1,
  forbidOnly: true,
  retries: 0, // Some existing tests create records. Avoid repeating side effects.
  globalTimeout: 90 * 60 * 1000,
  outputDir: 'test-results',
  use: {
    ...local.use,
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1440, height: 900 },
    launchOptions: { ...local.use?.launchOptions, args: [] },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'automation-reports', open: 'never' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
});
