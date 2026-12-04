import { defineConfig, devices, Project } from '@playwright/test';
import { config } from './src/config/env';
import { CUSTOMER_STATE } from './src/config/paths';

const browsers= [
  { name: 'chromium', device: devices['Desktop Chrome'] },
  { name: 'firefox', device: devices['Desktop Firefox'] },
  { name: 'webkit', device: devices['Desktop Safari'] },
];

const browserProjects: Project[]= browsers.flatMap(({ name, device }) => {
  const chromiumOnly= name === 'chromium' ? [] : [/api\//, /a11y\//, /visual\//];
  return [
    {
      name,
      use: {...device},
      testIgnore: [/.*\.setup\.ts/, /authenticated\//, ...chromiumOnly],
    },
    {
      name: `${name}-auth`,
      use: {...device, storageState: CUSTOMER_STATE},
      testMatch: /authenticated\/.*\.spec\.ts/,
      dependencies: ['setup'],
    },
  ];
});

export default defineConfig({
  testDir: './tests',
  globalSetup: './src/config/global-setup.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: config.timeouts.test,
  expect: { timeout: config.timeouts.expect },
  grepInvert: process.env.RUN_QUARANTINE ? undefined: /@quarantine/,
  reporter: process.env.CI 
  ? [
      ['github'], 
      ['blob'], 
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
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    //Logs in through the UI once and saves the session to disk
    { name: 'setup', testMatch: /.*\.setup\.ts/ }, ...browserProjects],
});
