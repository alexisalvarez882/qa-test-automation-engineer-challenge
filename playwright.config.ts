import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html'], ['json', { outputFile: 'test-results.json' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://automationexercise.com/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15000,
    testIdAttribute: "data-qa"
  },
  timeout: 60_000,
  expect: {
    timeout: 25_000
  },
  projects: [
    // ── Desktop ───────────────────────────────────────────────────────────────
    {
      name: 'desktop-chrome',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'desktop-firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'desktop-safari',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // ── Tablet ────────────────────────────────────────────────────────────────
    {
      name: 'tablet-ipad',
      use: {
        ...devices['iPad Pro 11'],
      },
    },
    {
      name: 'tablet-ipad-landscape',
      use: {
        ...devices['iPad Pro 11 landscape'],
      },
    },

    // ── Mobile ────────────────────────────────────────────────────────────────
    {
      name: 'mobile-iphone',
      use: {
        ...devices['iPhone 15'],
      },
    },
    {
      name: 'mobile-iphone-landscape',
      use: {
        ...devices['iPhone 15 landscape'],
      },
    },
    {
      name: 'mobile-android',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'mobile-android-landscape',
      use: {
        ...devices['Pixel 7 landscape'],
      },
    },
  ],
});
