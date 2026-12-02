import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { config } from '../src/config/env';
import { CUSTOMER_STATE } from '../src/config/paths';

setup('authenticate as customer', async ({ page }) => {
    const loginPage= new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(config.users.customer.email, config.users.customer.password);
    await expect(page).toHaveURL(/\/account/);
    await page.context().storageState({ path: CUSTOMER_STATE});
})