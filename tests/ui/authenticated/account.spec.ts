import { test, expect } from "../../../src/fixtures";

test.describe('Account (pre-authenticated)', { tag: '@ui' }, ()=> {
    test('customer lands on the account page', async ({ accountPage, page }) => {
        await accountPage.goto();
        await expect(page).toHaveURL(/\/account/);
        await expect(accountPage.header.userMenu).toContainText('Jane Doe');
    });
});