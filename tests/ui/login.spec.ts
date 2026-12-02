import { test, expect } from "../../src/fixtures";
import { config } from "../../src/config/env"; 

test.describe('Login', { tag: '@ui' }, ()=> {
    test('customer can log in', async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login(config.users.customer.email, config.users.customer.password);
        await expect(page).toHaveURL(/\/account/);
    });

    test('wrong password shows an error', async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login(config.users.customer.email, config.users.customer.password);
        await expect(loginPage.error).toBeVisible();
        await expect(page).toHaveURL(/\/auth\/login/);
    });
});