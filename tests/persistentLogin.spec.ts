import { test } from '@playwright/test';
import { chromium } from 'playwright';
import { LoginPage } from './pages/LoginPage';
import { config } from '../config/test-config';

test('Salesforce Persistent Login', async () => {
    test.setTimeout(0);

    const context = await chromium.launchPersistentContext(
        './playwright-user-data',
        {
            headless: false,
            channel: 'msedge',
            viewport: { width: 1280, height: 900 }
        }
    );

    try {
        const page = context.pages()[0] || await context.newPage();

        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();

        await loginPage.login(
            config.username,
            config.password
        );

        console.log('Login steps completed.');

        // Keep browser open to inspect the authentication result.
        await page.pause();

    } finally {
        await context.close();
    }
});