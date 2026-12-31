import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ApplicationPage } from './ApplicationPage.ts';

export class FormDetailsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async verifyFormDetailsPage(formName: string): Promise<void> {
        await expect(
            this.page.getByText(formName, { exact: true }).first()
        ).toBeVisible();
    }

    async verifyFieldValue(value: string): Promise<void> {
        await expect(
            this.page.getByText(value, { exact: true }).first()
        ).toBeVisible();
    }

    async verifyApplicationLink(): Promise<void> {
        const applicationLink = this.page.locator(
            'a[href*="c__url="]'
        ).first();

        await expect(applicationLink).toBeVisible();
        await expect(applicationLink).toHaveAttribute(
            'href',
            /c__url=/
        );
    }

    async verifyUserFriendlyUrl(): Promise<void> {
        const friendlyUrl = this.page.locator(
            'a[href*="c__url="]'
        ).first();

        await expect(friendlyUrl).toBeVisible();
    }

    async verifyUrlExtension(extension: string): Promise<void> {
        await this.verifyFieldValue(extension);
    }
    async openApplicationLink(): Promise<Page> {

        const newPagePromise = this.page.context().waitForEvent('page');

        await this.page.locator('a[href*="c__url="]').first().click();

        const newPage = await newPagePromise;

        await newPage.waitForLoadState('domcontentloaded');

        return newPage;
    }
}
