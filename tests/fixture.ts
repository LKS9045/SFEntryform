// import { test as base, chromium } from '@playwright/test';
// import type { BrowserContext, Page } from '@playwright/test';
//
// const userDataDir = 'C:\\Users\\shehadl\\PlaywrightChromeProfile';
//
// type Fixtures = {
//     context: BrowserContext;
//     page: Page;
// };
//
// export const test = base.extend<Fixtures>({
//     context: async ({}, use) => {
//         const context = await chromium.launchPersistentContext(userDataDir, {
//             channel: 'chrome',
//             headless: false,
//         });
//
//         await use(context);
//         await context.close();
//     },
//
//     page: async ({ context }, use) => {
//         const page = context.pages()[0] || await context.newPage();
//         await use(page);
//     },
// });
//
// export { expect } from '@playwright/test';

import { test as base, expect } from '@playwright/test';

// Reuse Playwright's standard browser context.
export const test = base.extend({});

export { expect };