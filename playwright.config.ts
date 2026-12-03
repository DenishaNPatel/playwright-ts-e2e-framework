import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config/env';
import { CUSTOMER_STATE } from './src/config/paths';

export default defineConfig({
  testDir: './tests',
  globalSetup: './src/config/global-setup.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  grepInvert: process.env.RUN_QUARANTINE ? undefined: /@quarantine/,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: config.timeouts.test,
  expect: { timeout: config.timeouts.expect },
  reporter: process.env.CI 
  ? [
      ['github'], 
      ['html', { open:'never' }], 
      ['junit', { outputFile: 'results/junit.xml' }], 
      ['allure-playwright', { resultsDir: 'allure-results'}],
    ]
  : [
      ['list'], 
      ['html', { open:'never'}],
      ['allure-playwright', { resultsDir: 'allure-results'}],
    ],
  use: {
    baseURL: config.baseUrl,
    testIdAttribute: 'data-test',
    actionTimeout: config.timeouts.action,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },

  projects: [
    //Logs in through the UI once and saves the session to disk
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    //Smoke, API and public UI tests. No login required.
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore:[/.*\.setup\.ts/, /authenticated\//],
    },

    //Tests that start already logged in as the customer.
    {
      name: 'chromium-auth',
      use: { ...devices['Desktop Chrome'], storageState: CUSTOMER_STATE, video: 'retain-on-failure', },
      testMatch: /authenticated\/.*\.spec\.ts/,
      dependencies: ['setup'],
    },
  ],
});
