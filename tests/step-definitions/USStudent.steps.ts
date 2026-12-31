import { When } from '@cucumber/cucumber';
import { TestContext } from '../support/TestContext';
import { ApplicationPage } from '../pages/ApplicationPage.ts';

When(
    'User opens the application link',
    async function (this: TestContext) {

        const newPagePromise =
            this.page.context().waitForEvent('page');

        await this.formDetailsPage.openApplicationLink();

        const applicationTab = await newPagePromise;

        await applicationTab.waitForLoadState('domcontentloaded');

        this.applicationPage = new ApplicationPage(applicationTab);
        this.page = applicationTab;
    }
);