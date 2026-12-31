import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ApplicationPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async verifyApplicationPageOpened(): Promise<void> {
        await expect(this.page.locator('body')).toBeVisible();
        await expect(this.page).toHaveURL(/c__url=/);
    }

}