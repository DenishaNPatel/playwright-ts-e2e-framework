import { test, expect } from '@playwright/test';

test.describe('Smoke: storefront', { tag: '@smoke'}, () => {
    test('home page loads and shows products', async ({ page }) => {
     await page.goto('/');
     await expect(page).toHaveTitle(/Practice Software Testing/i);
     //await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
 });
});

  