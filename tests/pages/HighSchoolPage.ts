import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HighSchoolPage extends BasePage {

    readonly usStatesOption: Locator;
    readonly outsideUSOption: Locator;
    readonly homeschoolOption: Locator;

    readonly schoolName: Locator;
    readonly schoolCode: Locator;
    readonly schoolCity: Locator;
    readonly schoolState: Locator;
    readonly schoolCountry: Locator;

    constructor(page: Page) {
        super(page);

        this.usStatesOption = page.getByLabel('U.S. States');
        this.outsideUSOption = page.getByLabel('Outside U.S.');
        this.homeschoolOption = page.getByLabel('Homeschool');

        this.schoolName = page.getByLabel('High School Name');
        this.schoolCode = page.getByLabel('High School Code');
        this.schoolCity = page.getByLabel('City');
        this.schoolState = page.getByLabel('State');
        this.schoolCountry = page.getByLabel('Country');
    }

    async selectUSStates(): Promise<void> {
        await this.usStatesOption.check();
    }

    async selectOutsideUS(): Promise<void> {
        await this.outsideUSOption.check();
    }

    async selectHomeschool(): Promise<void> {
        await this.homeschoolOption.check();
    }

    async enterUSHighSchool(data: {
        schoolName: string;
        schoolCode: string;
        city: string;
        state: string;
    }): Promise<void> {

        await this.fill(this.schoolName, data.schoolName);
        await this.fill(this.schoolCode, data.schoolCode);
        await this.fill(this.schoolCity, data.city);
        await this.schoolState.selectOption({ label: data.state });
    }

    async enterForeignHighSchool(data: {
        schoolName: string;
        schoolCode?: string;
        city: string;
        country: string;
    }): Promise<void> {

        await this.fill(this.schoolName, data.schoolName);

        if (data.schoolCode) {
            await this.fill(this.schoolCode, data.schoolCode);
        }

        await this.fill(this.schoolCity, data.city);
        await this.schoolCountry.selectOption({
            label: data.country
        });
    }

    async enterHomeschoolInformation(data: {
        city: string;
        state: string;
    }): Promise<void> {

        await this.fill(this.schoolCity, data.city);
        await this.schoolState.selectOption({
            label: data.state
        });
    }
}