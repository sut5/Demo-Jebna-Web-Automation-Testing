import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const isCi = Boolean(process.env.CI);
const baseURL = process.env.BASE_URL ?? 'https://jebena.app';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  workers: isCi ? 2 : undefined,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: isCi
    ? [
        ['github'],
        ['junit', { outputFile: 'test-results/junit/results.xml' }],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
      ]
    : [
        ['list'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
      ],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
  projects: [
    {
      name: 'chromium-auth',
      testIgnore: /tests[\\/]+live[\\/]+/,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'firefox-smoke',
      testMatch: /tests[\\/]+auth[\\/]+auth-ui\.spec\.ts/,
      grep: /@smoke/,
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'webkit-smoke',
      testMatch: /tests[\\/]+auth[\\/]+auth-ui\.spec\.ts/,
      grep: /@smoke/,
      use: {
        ...devices['Desktop Safari'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'tablet-responsive',
      testMatch: /tests[\\/]+responsive[\\/]+.*\.spec\.ts/,
      use: {
        ...devices['iPad Mini'],
      },
    },
    {
      name: 'mobile-responsive',
      testMatch: /tests[\\/]+responsive[\\/]+.*\.spec\.ts/,
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'live-auth',
      testMatch: /tests[\\/]+live[\\/]+.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
});
