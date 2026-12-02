import { APIResponse } from "@playwright/test";
import { ApiClient } from "./api-client";

export interface LoginResponse {
    access_token: string;
}

export class AuthApi {
    constructor(private readonly client: ApiClient) {}

    login(email: string, password: string): Promise<APIResponse> {
        return this.client.post('/users/login', { data: { email, password } });
    }

    async getToken(email: string, password: string): Promise<string> {
        const response= await this.login(email, password);
        if (!response.ok()) {
            throw new Error(`Login failed for ${email}: HTTP ${response.status()} ${await response.text()}`);
        }
        const body= (await response.json()) as LoginResponse;
        return body.access_token;
    }
}