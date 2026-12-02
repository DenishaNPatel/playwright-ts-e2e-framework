import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/api-client';
import { AuthApi } from '../api/auth.api';
import { UserApi } from '../api/users.api';
import { config } from '../config/env';
import { buildUser, NewUser } from '../data/user.builder';

type TestFixtures= {
    api: ApiClient;
    customerApi: ApiClient;
    registeredUser: NewUser;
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
});

export { expect }