import { test, expect } from "../../src/fixtures";
import { CartsApi } from "../../src/api/carts.api"; 

test.describe('Carts API', { tag: '@api' }, ()=> {
    test('cart built via API contains the added product', async ({ api, cartWithProduct }) => {
        const response= await new CartsApi(api).get(cartWithProduct.id);
        expect(response.ok()).toBeTruthy();
        const body= await response.json()
        expect(JSON.stringify(body)).toContain(String(cartWithProduct.product.id));
    });
});