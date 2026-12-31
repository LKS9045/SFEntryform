import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class StudentAddressPage extends BasePage {
    readonly addressLine1: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly provinceRegion: Locator;
    readonly zipCode: Locator;
    readonly country: Locator;

    constructor(page: Page) {
        super(page);

        this.addressLine1 = page.getByLabel('Address Line 1');
        this.city = page.getByLabel('City');
        this.state = page.getByLabel('State');
        this.provinceRegion = page.getByLabel('Province/Region');
        this.zipCode = page.getByLabel('ZIP Code');
        this.country = page.getByLabel('Country');
    }

    async enterUSAddress(data: {
        addressLine1: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    }): Promise<void> {
        await this.fill(this.addressLine1, data.addressLine1);
        await this.fill(this.city, data.city);
        await this.country.selectOption({ label: data.country });
        await this.state.selectOption({ label: data.state });
        await this.fill(this.zipCode, data.zipCode);
    }

    async enterForeignAddress(data: {
        addressLine1: string;
        city: string;
        provinceRegion: string;
        zipCode: string;
        country: string;
    }): Promise<void> {
        await this.fill(this.addressLine1, data.addressLine1);
        await this.fill(this.city, data.city);
        await this.country.selectOption({ label: data.country });
        await this.fill(this.provinceRegion, data.provinceRegion);
        await this.fill(this.zipCode, data.zipCode);
    }
}