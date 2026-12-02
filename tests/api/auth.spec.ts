import { test, expect } from "../../src/fixtures";
import { AuthApi } from "../../src/api/auth.api";
import { config } from "../../src/config/env";

test.describe('Auth API', { tag: '@api' }, ()=> {
    test('Valid credentials return an access token', async ({ api }) => {
        const response= await new AuthApi(api).login(
            config.users.customer.email,
            config.users.customer.password,
        );
        expect(response.status()).toBe(200);
        const body= await response.json();
        expect(body.access_token).toBeTruthy();
    });

    test('wrong password is rejected', async ({ api }) => {
        const response= await new AuthApi(api).login(config.users.customer.email, 'definitely-wrong');
        expect(response.status()).toBe(401);
    });
});