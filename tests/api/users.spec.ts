import { test, expect } from "../../src/fixtures";
import { AuthApi } from "../../src/api/auth.api";

test.describe('Users API', { tag: '@api' }, ()=> {
    test('a newly registered user can log in', async ({ api, registeredUser }) => {
        const response= await new AuthApi(api).login(registeredUser.email, registeredUser.password);
        expect(response.status()).toBe(200);
        expect((await response.json()).access_token).toBeTruthy();
    });
});