import { APIResponse } from "@playwright/test";
import { ApiClient } from "./api-client";
import { NewUser } from "../data/user.builder";

export class UserApi {
    constructor (private readonly client: ApiClient) {}

    register(user: NewUser): Promise<APIResponse> {
        return this.client.post('/users/register', { data: user });
    }
}