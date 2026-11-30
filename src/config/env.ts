import dotenv from 'dotenv';

dotenv.config();

type EnvName= 'local' | 'ci';

const defaults: Record<EnvName, { baseUrl: string; apiUrl:string; testTimeout: number}>= {
    local: { baseUrl: 'http://localhost:4200', apiUrl: 'http://localhost:8091', testTimeout: 30_000},
    ci: { baseUrl: 'http://localhost:4200', apiUrl: 'http://localhost:8091', testTimeout: 60_000}
    };

const envName= (process.env.TEST_ENV ?? 'local') as EnvName;

if (!(envName in defaults)) {
    throw new Error(`Unknown TEST_ENV "${envName}". Use one of: ${Object.keys(defaults).join(', ')}`);
}

const selected= defaults[envName];

export const config={
    env: envName,
    baseUrl: process.env.BASE_URL ?? selected.baseUrl,
    apiUrl: process.env.API_URL ?? selected.apiUrl,
    timeouts: {
        test: selected.testTimeout,
        expect: 10_000,
        action: 10_000,
    },
    users: {
        customer: {
            email: process.env.CUSTOMER_EMAIL ?? 'customer@practicesoftwaretesting.com',
            password: process.env.CUSTOMER_PASSWORD ?? 'welcome01',
        },
        admin: {
            email: process.env.ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com',
            password: process.env.ADMIN_PASSWORD ?? 'welcome01',
        },
    },
} as const;
