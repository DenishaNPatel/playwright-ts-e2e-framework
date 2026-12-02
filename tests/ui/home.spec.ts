import { test, expect } from "../../src/fixtures";

test.describe('Storefront', { tag: '@ui' }, ()=> {
    test.beforeEach(async ({ homePage}) => {
        await homePage.goto();
    });

    test('shows a grid of products', async ({ homePage }) => {
        await expect(homePage.productNames.first()).toBeVisible();
        await expect(homePage.productNames.count()).toBeGreaterThan(1);
    });

    test('search narrows the product list', async ({ homePage }) => {
        await homePage.search('hammer');
        await expect(async () => {
            const names= await homePage.productNames.allTextContents();
            expect(names.length).toBeGreaterThan(0);
            for (const name of names) {
                expect(name.toLowerCase()).toContain('hammer');
            }
        }).toPass();
    });
});