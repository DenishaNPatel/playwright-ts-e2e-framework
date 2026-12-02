import { test, expect } from "../../src/fixtures";
import { ProductApi, ProductPage } from "../../src/api/products.api";

test.describe('Products API', { tag: '@api' }, ()=> {
    test('lists products', async ({ api }) => {
        const response= await new ProductApi(api).list();
        expect(response.ok()).toBeTruthy();
        const body= (await response.json()) as ProductPage;
        expect(body.data.length).toBeGreaterThan(0);
    });

    test('gets a single product by id', async ({ api }) => {
        const products= new ProductApi(api);
        const list= (await (await products.list()).json()) as ProductPage;
        const first= list.data[0];

        const response=await products.get(first.id);
        expect(response.ok()).toBeTruthy();
        const product= await response.json();
        expect(product.name).toBe(first.name);
    });
});