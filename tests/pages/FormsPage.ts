import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class FormsPage extends BasePage {
    readonly formsNavigation: Locator;
    readonly searchList: Locator;

    constructor(page: Page) {
        super(page);

        this.formsNavigation = page.getByRole('link', {
            name: 'Forms',
            exact: true
        });

        this.searchList = page.locator(
            'input[name="Form-search-input"]'
        );
    }

    async openFormsPage(): Promise<void> {
        await this.click(this.formsNavigation);
        await this.waitForVisible(this.searchList);
    }

    async searchForForm(formName: string): Promise<void> {
        await this.fill(this.searchList, formName);
        await this.searchList.press('Enter');
    }

    async openForm(formName: string): Promise<void> {
        const formLink = this.page.getByRole('link', {
            name: formName,
            exact: true
        });

        await this.click(formLink);
    }

    async verifyFormsListDisplayed(): Promise<void> {
        await expect(this.searchList).toBeVisible();
    }

    async verifyFormDisplayed(formName: string): Promise<void> {
        const formLink = this.page.getByRole('link', {
            name: formName,
            exact: true
        });

        await expect(formLink).toBeVisible();
    }
}