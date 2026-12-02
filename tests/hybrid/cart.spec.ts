import { test, expect } from "../../src/fixtures";

const CART_ID_KEY= 'cart_id';
const CART_QUANTITY_KEY= 'cart_quantity';

test.describe('Cart (API setup, UI check)', { tag: '@hybrid' }, ()=> {
    test('cart built via API is shown in the UI', async ({ page, cartWithProduct}) => {
        await page.addInitScript(
            ({ idKey, qtyKey, id, qty }) => {
                window.sessionStorage.setItem(idKey, id);
                window.sessionStorage.setItem(qtyKey, String(qty));
            },
            { idKey: CART_ID_KEY, qtyKey: CART_QUANTITY_KEY, id: cartWithProduct.id, qty: cartWithProduct.quantity},
        );

        await page.goto('/checkout');
        await expect(page.getByTestId('product-title')).toContainText(cartWithProduct.product.name);
    });
});

