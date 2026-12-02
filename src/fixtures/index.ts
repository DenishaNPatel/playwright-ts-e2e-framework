import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/api-client';
import { AuthApi } from '../api/auth.api';
import { UserApi } from '../api/users.api';
import { CartsApi } from '../api/carts.api';
import { Product, ProductPage, ProductApi } from '../api/products.api';
import { config } from '../config/env';
import { buildUser, NewUser } from '../data/user.builder';
import { AccountPage } from '../pages/account.page';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';

export interface SeedCart {
    id: string;
    product: Product;
    quantity: number;
}

type TestFixtures= {
    api: ApiClient;
    customerApi: ApiClient;
    registeredUser: NewUser;
    homePage: HomePage;
    loginPage: LoginPage;
    accountPage: AccountPage;
    cartWithProduct: SeedCart;
};

type WorkerFixtures= {
    customerToken: string;
};

export const test= base.extend<TestFixtures, WorkerFixtures> ({
    //Logs in once per worker and reuses the token for every test in that worker
    customerToken: [
        async ({}, use) => {
            const anonymous= await ApiClient.create();
            const token= await new AuthApi(anonymous).getToken(
                config.users.customer.email,
                config.users.customer.password,
            );
            await anonymous.dispose();
            await use(token);
        },
        { scope: 'worker' }
    ],

    //Unauthenticated client
    api: async ({}, use) => {
        const client= await ApiClient.create();
        await use(client);
        await client.dispose();
    },

    //Client authenticated as the seeded customer
    customerApi: async ({ customerToken }, use)=> {
        const client= await ApiClient.create(customerToken);
        await use(client);
        await client.dispose();
    },

    //A brand-new user, registered through the API before the test starts
    registeredUser: async ({ api }, use)=> {
        const user= buildUser();
        const response= await new UserApi(api).register(user);
        expect(response.status(), `register failed: ${await response.text()}`).toBe(201);
        await use(user);
    },

    cartWithProduct: async ({ api }, use)=> {
        const list= (await (await new ProductApi(api).list()).json()) as ProductPage;
        const product= list.data[0];

        const carts= new CartsApi(api);
        const created= await carts.create();
        expect(created.ok(), `create cart failed: ${await created.text()}`).toBeTruthy();
        const { id }= (await created.json()) as { id: string };

        const added= await carts.addItem(id, product.id, 1);
        expect(added.ok(), `add item failed: ${await added.text()}`).toBeTruthy();

        await use({ id, product, quantity: 1 });
    },

    homePage: async ({ page }, use) => use(new HomePage(page)),
    loginPage: async ({ page }, use) => use(new LoginPage(page)),
    accountPage: async ({ page }, use) => use(new AccountPage(page)),
});

export { expect }