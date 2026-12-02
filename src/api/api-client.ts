import { APIRequestContext, APIResponse, request } from '@playwright/test';
import { config } from '../config/env';

type RequestOptions= {
    data?: unknown;
    params?: Record<string, string | number | boolean>;
};

export class ApiClient {
    private constructor(private readonly context: APIRequestContext) {}

    static async create(token?: string): Promise<ApiClient> {
        const context= await request.newContext({
            baseURL: config.apiUrl,
            extraHTTPHeaders: {
                Accept: 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` }: {}),
            },
        });
        return new ApiClient(context);
    }

    get(path: string, options?: RequestOptions): Promise<APIResponse> {
        return this.context.get(path,options);
    }

    post(path: string, options?: RequestOptions): Promise<APIResponse> {
        return this.context.post(path,options);
    }

    put(path: string, options?: RequestOptions): Promise<APIResponse> {
        return this.context.put(path,options);
    }

    delete(path: string, options?: RequestOptions): Promise<APIResponse> {
        return this.context.delete(path,options);
    }

    dispose(): Promise<void> {
        return this.context.dispose();
    }
}