import { test, expect } from "../../src/fixtures";

test.describe('Registration to login (API setup, UI check)', { tag: '@hybrid' }, ()=> {
    test('user registered via API can log in through the UI', async ({ 
        registeredUser,
        loginPage,
        accountPage,
        page,
     }) => {
        await loginPage.goto();
        await loginPage.login(registeredUser.email, registeredUser.password);

        await expect(page).toHaveURL(/\/account/);
        await expect(accountPage.header.userMenu).toContainText(
            `${registeredUser.first_name} ${registeredUser.last_name}`,
        );
    });
});