import { chromium } from '@playwright/test';
import * as path from 'path';
import { config } from '../config/test-config';

async function testSalesforceSession() {
    const userDataDir = path.resolve(
        process.cwd(),
        'playwright',
        'salesforce-user-data'
    );

    console.log('Launching persistent Salesforce browser...');

    const context = await chromium.launchPersistentContext(
        userDataDir,
        {
            headless: false
        }
    );

    try {
        const page = context.pages()[0] || await context.newPage();

        console.log('Opening Salesforce QA...');
        await page.goto(config.baseURL);

        console.log('Salesforce URL:', page.url());
        console.log('Complete the normal sign-in if prompted.');
        console.log('After sign-in, close the browser window.');

        await new Promise<void>((resolve) => {
            context.on('close', () => resolve());
        });

        console.log('Persistent browser closed.');
    } catch (error) {
        console.error('Salesforce session error:', error);
        await context.close();
    }
}

testSalesforceSession();