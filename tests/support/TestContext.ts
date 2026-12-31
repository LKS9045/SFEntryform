import { World } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { FormsPage } from '../pages/FormsPage';
import { SalesforceAuthResult } from './SalesforceAuth';
import { FormDetailsPage } from '../pages/FormDetailsPage';
import { ApplicationPage } from '../pages/ApplicationPage';
import { HighSchoolPage } from '../pages/HighSchoolPage';
import { StudentInformationPage } from '../pages/StudentInformationPage';
import { StudentAddressPage } from '../pages/StudentAddressPage';



export class TestContext extends World {
    context!: BrowserContext;
    page!: Page;

    loginPage!: LoginPage;
    formsPage!: FormsPage;
    formDetailsPage!: FormDetailsPage;
    applicationPage!: ApplicationPage;
    highSchoolPage!: HighSchoolPage;
    studentInformationPage!: StudentInformationPage;
    studentAddressPage!: StudentAddressPage;


    // Salesforce API authentication
    salesforceAuth!: SalesforceAuthResult;
}