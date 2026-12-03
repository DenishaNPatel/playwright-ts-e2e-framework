import { test, expect } from '../../src/fixtures';
import { expectNoSeriousA11yViolations } from '../../src/utils/a11y';

const KNOWN_ISSUES: string[]= [];

test.describe('Accessibility', { tag: '@a11y' }, ()=> {
    test('home page has no critical or serious violations', async ({ homePage, page }, testInfo) => {
        await homePage.goto();
        await expect(homePage.productNames.first()).toBeVisible();
        await expectNoSeriousA11yViolations(page, testInfo, { disableRules: KNOWN_ISSUES });
    });

    test('login page has no critical or serious violations', async ({ loginPage, page }, testInfo) => {
        await loginPage.goto();
        await expect(loginPage.email).toBeVisible();
        await expectNoSeriousA11yViolations(page, testInfo, { disableRules: KNOWN_ISSUES });
    });
});