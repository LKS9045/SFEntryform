import {
    Given,
    When,
    Then
} from '@cucumber/cucumber';

import { expect } from '@playwright/test';
import { TestContext } from '../support/TestContext';
import { config } from '../../config/test-config';

// GIVEN
Given(
    'User navigate to the Salesforce login page',
    async function (this: TestContext) {
        await this.loginPage.openLoginPage();
    }
);

// WHEN
When(
    'User enters an empty username',
    async function (this: TestContext) {
        await this.loginPage.enterUsername('');
    }
);

When(
    'User enters a valid username',
    async function (this: TestContext) {
        await this.loginPage.enterUsername(config.username);
    }
);
When(
    'User clicks Next',
    async function (this: TestContext) {
        await this.loginPage.clickNext();
    }
);

When(
    'User enters an invalid username',
    async function (this: TestContext) {
        await this.loginPage.enterUsername('invalid_username@example.com');
    }
);

When(
    'User enters a valid password',
    async function (this: TestContext) {
        await this.loginPage.enterPassword(config.password);
    }
);


When(
    'User enters an empty password',
    async function (this: TestContext) {
        await this.loginPage.enterPassword('');
    }
);

When(
    'User enters an invalid password',
    async function (this: TestContext) {
        await this.loginPage.enterPassword('invalid_password');
    }
);

When(
    'User clicks the Login button',
    async function (this: TestContext) {
        await this.loginPage.clickLogin();
    }
);

// THEN
Then(
    'the Salesforce login page should be displayed',
    async function (this: TestContext) {
        await expect(this.loginPage.username).toBeVisible();
    }
);

Then(
    'the login validation message should be {string}',
    async function (this: TestContext, expectedMessage: string) {
        await expect(this.loginPage.errorMessage).toHaveText(expectedMessage);
    }
);

Then(
    'the invalid credentials error message should be {string}',
    async function (this: TestContext, expectedMessage: string) {
        await expect(this.loginPage.errorMessage).toHaveText(expectedMessage);
    }

);
Then(
    'Salesforce home page should be displayed',
    async function (this: TestContext) {
        await this.page.waitForURL(
            'https://nmsc-entryforms--nmscqa.sandbox.lightning.force.com/lightning/page/home',
            { timeout: 120000 }
        );

        await expect(this.page).toHaveURL(
            'https://nmsc-entryforms--nmscqa.sandbox.lightning.force.com/lightning/page/home'
        );
    }
);