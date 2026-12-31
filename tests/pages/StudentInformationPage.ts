import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class StudentInformationPage extends BasePage {

    readonly firstName: Locator;
    readonly middleName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly phone: Locator;
    readonly dateOfBirth: Locator;

    constructor(page: Page) {
        super(page);

        this.firstName = page.getByLabel('First Name');
        this.middleName = page.getByLabel('Middle Name');
        this.lastName = page.getByLabel('Last Name');
        this.email = page.getByLabel('Email');
        this.phone = page.getByLabel('Phone');
        this.dateOfBirth = page.getByLabel('Date of Birth');
    }

    async enterStudentInformation(data: {
        firstName: string;
        middleName?: string;
        lastName: string;
        email: string;
        phone: string;
        dateOfBirth: string;
    }): Promise<void> {

        const dob = new Date(data.dateOfBirth);

        if (Number.isNaN(dob.getTime())) {
            throw new Error('Invalid date of birth: ' + data.dateOfBirth);
        }

        const year = dob.getUTCFullYear();

        if (year < 2006 || year > 2009) {
            throw new Error(
                'Date of birth must be between 2006 and 2009.'
            );
        }

        await this.fill(this.firstName, data.firstName);

        if (data.middleName) {
            await this.fill(this.middleName, data.middleName);
        }

        await this.fill(this.lastName, data.lastName);
        await this.fill(this.email, data.email);
        await this.fill(this.phone, data.phone);
        await this.fill(this.dateOfBirth, data.dateOfBirth);
    }
}