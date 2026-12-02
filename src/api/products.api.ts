import { APIResponse } from "@playwright/test";
import { ApiClient } from "./api-client";


export interface Product {
    id: string | number;
    name: string;
    price: number;
}

export interface ProductPage {
    data: Product[];
}

export class ProductApi {
    constructor (private readonly client: ApiClient) {}

    list(params: Record<string, string | number> = {}): Promise<APIResponse> {
        return this.client.get('/products', { params });
    }

    get(id: string | number): Promise<APIResponse> {
        return this.client.get(`/products/${id}`);
    }
}