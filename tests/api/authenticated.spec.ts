import { test, expect } from "../../src/fixtures";

test.describe('Authenticated client', { tag: '@api' }, ()=> {
    test('customer token is accepted by the API', async ({ customerApi }) => {
        const response= await customerApi.get('/users/me');
        expect(response.status()).toBe(200);
    });
});