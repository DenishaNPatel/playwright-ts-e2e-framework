import { test, expect } from '../../src/fixtures';

test.describe('Visual', { tag: '@visual' }, ()=> {
    test('login form', async ({ loginPage, page }) => {
        await loginPage.goto();
        await expect(loginPage.email).toBeVisible();
        await expect(page.locator('form').first()).toHaveScreenshot('login-form.png',{
            animations: 'disabled',
            maxDiffPixelRatio: 0.01,
        });
    });

    test('header when logged out', async ({ homePage, page }) => {
        await homePage.goto();
        await expect(homePage.header.signIn).toBeVisible();
        await expect(page.locator('nav').first()).toHaveScreenshot('header-logged-out.png',{
            animations: 'disabled',
            maxDiffPixelRatio: 0.01,
        });
    });
});