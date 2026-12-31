
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  //testMatch: '**/salesforce-login.spec.ts',
  testMatch: '**/*.spec.ts',

  timeout: 120000,

  expect: {
    timeout: 15000,
  },

  fullyParallel: false,
  workers: 1,
  retries: 0,

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});