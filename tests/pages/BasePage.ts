import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigate to a URL
    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    // Click an element
    async click(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    // Enter text into a field
    async fill(locator: Locator, value: string): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(value);
    }

    // Select an option from a dropdown
    async selectOption(locator: Locator, value: string): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.selectOption(value);
    }

    // Wait until an element is visible
    async waitForVisible(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    // Check whether an element is visible
    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    // Verify that an element contains expected text
    async verifyText(
        locator: Locator,
        expectedText: string
    ): Promise<void> {
        await expect(locator).toContainText(expectedText);
    }

    // Get text from an element
    async getText(locator: Locator): Promise<string | null> {
        return await locator.textContent();
    }
}