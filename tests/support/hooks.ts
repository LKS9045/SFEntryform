
import {
    BeforeAll,
    AfterAll,
    Before,
    After,
    Status,
    setDefaultTimeout,
    setWorldConstructor
} from '@cucumber/cucumber';

import {
    chromium,
    Browser,
    BrowserContext
} from '@playwright/test';

import { TestContext } from './TestContext';
import { LoginPage } from '../pages/LoginPage';
import { FormsPage } from '../pages/FormsPage';
import { FormDetailsPage } from '../pages/FormDetailsPage';
import { ApplicationPage } from '../pages/ApplicationPage.ts';
import { HighSchoolPage } from '../pages/HighSchoolPage.ts';
import { StudentInformationPage } from '../pages/StudentInformationPage';
import { StudentAddressPage } from '../pages/StudentAddressPage';

import * as fs from 'fs';
import * as path from 'path';

setDefaultTimeout(120000);
setWorldConstructor(TestContext);

let browser: Browser;
let persistentContext: BrowserContext;

const userDataDir = path.join(
    process.cwd(),
    '.auth',
    'salesforce-profile'
);

BeforeAll(async function () {
    console.log('Starting Salesforce browser...');

    fs.mkdirSync(userDataDir, { recursive: true });

    // Fresh browser for login scenarios
    browser = await chromium.launch({
        headless: false
    });

    // Saved browser session for all authenticated scenarios
    persistentContext = await chromium.launchPersistentContext(
        userDataDir,
        {
            headless: false
        }
    );

    console.log('Salesforce browser started.');
});

Before(async function (this: TestContext, scenario) {

    const isLoginScenario = scenario.pickle.tags.some(
        tag => tag.name === '@login'
    );

    if (isLoginScenario) {
        this.context = await browser.newContext();

        console.log('Using fresh browser context for login scenario.');
    } else {
        this.context = persistentContext;

        console.log('Using saved Salesforce browser session.');
    }

    // Each scenario gets its own page
    this.page = await this.context.newPage();

    this.loginPage = new LoginPage(this.page);
    this.formsPage = new FormsPage(this.page);
    this.formDetailsPage = new FormDetailsPage(this.page);
    this.applicationPage = new ApplicationPage(this.page);
    this.highSchoolPage = new HighSchoolPage(this.page);
    this.studentInformationPage = new StudentInformationPage(this.page);
    this.studentAddressPage = new StudentAddressPage(this.page);

    console.log('Scenario page ready:', this.page.url());
});

After(async function (this: TestContext, scenario) {
    console.log('AFTER HOOK:', scenario.pickle.name);
    console.log('STATUS:', scenario.result?.status);

    if (scenario.result?.status === Status.FAILED) {
        try {
            if (this.page && !this.page.isClosed()) {
                const screenshotFolder = path.join(
                    process.cwd(),
                    'reports',
                    'screenshots'
                );

                fs.mkdirSync(screenshotFolder, {
                    recursive: true
                });

                const screenshotPath = path.join(
                    screenshotFolder,
                    `failure-${Date.now()}.png`
                );

                const screenshot = await this.page.screenshot({
                    path: screenshotPath,
                    fullPage: true
                });

                await this.attach(screenshot, 'image/png');

                console.log('SCREENSHOT SAVED:', screenshotPath);
            }
        } catch (error) {
            console.error('Screenshot error:', error);
        }
    }

    // Close the scenario page
    if (this.page && !this.page.isClosed()) {
        await this.page.close();
    }

    // Close only the temporary login context
    if (this.context && this.context !== persistentContext) {
        await this.context.close();
    }
});

AfterAll(async function () {
    console.log('Closing Salesforce browser...');

    await persistentContext?.close();
    await browser?.close();

    console.log('Salesforce browser closed.');
});
