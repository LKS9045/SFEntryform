import { test, expect } from './fixture';
import { LoginPage } from './pages/LoginPage';
import { config } from '../config/test-config';

test('Salesforce QA Login', async ({ page }) => {

    // Set timeouts
    page.setDefaultTimeout(config.defaultTimeout);
    page.setDefaultNavigationTimeout(config.navigationTimeout);

    // Open Salesforce QA
    const loginPage = new LoginPage(page);
    await page.goto(config.baseURL);

    // Complete two-step login
    await loginPage.login(
        config.username,
        config.password
    );

    // Complete passkey verification manually on your phone if prompted

    // Verify successful Salesforce login
    await expect(page).toHaveURL(
        /lightning\.force\.com/,
        { timeout: config.navigationTimeout }
    );

    // Save authenticated browser session
    await page.context().storageState({
        path: 'playwright/.auth/salesforce.json'
    });

    console.log('Salesforce session saved successfully.');
});
