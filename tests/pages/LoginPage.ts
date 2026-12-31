import { Page, Locator } from '@playwright/test';
import { config } from '../../config/test-config';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly nextButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.username = page.locator('//input[@id="username"]');
        this.password = page.locator('//input[@id="password"]');

        this.nextButton = page.locator('//input[@id="Login"]');
        this.loginButton = page.locator('//input[@id="Login"]');

        this.errorMessage = page.locator('//div[@id="error"]');
    }

    async openLoginPage(): Promise<void> {
        await this.navigateTo(config.baseURL);
        console.log('Salesforce login page opened:', this.page.url());
    }

    async enterUsername(username: string): Promise<void> {
        await this.fill(this.username, username);
    }

    async clickNext(): Promise<void> {
        await this.click(this.nextButton);
        await this.waitForVisible(this.password);
    }

    async enterPassword(password: string): Promise<void> {
        await this.fill(this.password, password);
    }

    async clickLogin(): Promise<void> {
        await this.click(this.loginButton);
    }

    async login(username: string, password: string): Promise<void> {
        await this.openLoginPage();
        await this.enterUsername(username);
        await this.clickNext();
        await this.enterPassword(password);
        await this.clickLogin();
    }
}