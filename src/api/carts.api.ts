import { APIResponse } from "@playwright/test";
import { ApiClient } from "./api-client";

export class CartsApi {
    constructor (private readonly client: ApiClient) {}

    create(): Promise<APIResponse> {
        return this.client.post('/carts');
    }

    addItem(cartId: string, productId: string | number, quantity= 1): Promise<APIResponse> {
        return this.client.post(`/carts/${cartId}`, {
            data: { product_id: productId, quantity },
        });
    }

    get(cartId: string): Promise<APIResponse> {
        return this.client.get(`/carts/${cartId}`);
    }
}