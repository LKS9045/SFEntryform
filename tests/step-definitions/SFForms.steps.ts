import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { TestContext } from '../support/TestContext';


// GIVEN

Given(
    'User is logged in to Salesforce',
    async function (this: TestContext) {
        const homeUrl =
            'https://nmsc-entryforms--nmscqa.sandbox.lightning.force.com/lightning/page/home';

        await this.page.goto(homeUrl);

        await this.page.waitForURL(homeUrl, {
            timeout: 120000
        });

        await expect(
            this.page.getByRole('link', {
                name: 'Forms',
                exact: true
            })
        ).toBeVisible();
    }
);

Given(
    'User is on the Salesforce Forms page',
    async function (this: TestContext) {
        await this.formsPage.openFormsPage();
    }
);

// WHEN

When(
    'User navigates to the Forms page',
    async function (this: TestContext) {
        await this.formsPage.openFormsPage();
    }
);

When(
    'User searches for form {string}',
    async function (this: TestContext, formName: string) {
        await this.formsPage.searchForForm(formName);
    }
);

When(
    'User opens the form {string}',
    async function (this: TestContext, formName: string) {
        await this.formsPage.openForm(formName);
    }
);

// THEN

Then(
    'the Salesforce Forms list should be displayed',
    async function (this: TestContext) {
        await this.formsPage.verifyFormsListDisplayed();
    }
);

Then(
    'the form {string} should be displayed in the list',
    async function (this: TestContext, formName: string) {
        await this.formsPage.verifyFormDisplayed(formName);
    }
);

// FORM DETAILS

Then(
    'the form details page should be displayed',
    async function (this: TestContext) {
        await expect(this.page).toHaveURL(/Form__c/);
    }
);

Then(
    'the form name should be {string}',
    async function (this: TestContext, formName: string) {
        await this.formDetailsPage.verifyFormDetailsPage(formName);
    }
);

Then(
    'the sponsor should be {string}',
    async function (this: TestContext, sponsor: string) {
        await this.formDetailsPage.verifyFieldValue(sponsor);
    }
);

Then(
    'the publish date should be {string}',
    async function (this: TestContext, publishDate: string) {
        await this.formDetailsPage.verifyFieldValue(publishDate);
    }
);

Then(
    'the form status should be {string}',
    async function (this: TestContext, status: string) {
        await this.formDetailsPage.verifyFieldValue(status);
    }
);

Then(
    'the URL extension should be {string}',
    async function (this: TestContext, extension: string) {
        await this.formDetailsPage.verifyUrlExtension(extension);
    }
);

// APPLICATION LINK

Then(
    'the application link should be displayed',
    async function (this: TestContext) {
        await this.formDetailsPage.verifyApplicationLink();
    }
);

Then(
    'the user friendly URL should be displayed',
    async function (this: TestContext) {
        await this.formDetailsPage.verifyUserFriendlyUrl();
    }
);

Then(
    'the URL extension should be {string}',
    async function (this: TestContext, extension: string) {
        await this.formDetailsPage.verifyUrlExtension(extension);
    }
);
