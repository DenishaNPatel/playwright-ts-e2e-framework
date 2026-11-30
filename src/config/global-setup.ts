import { config } from './env';

async function assertReachable(name:string, url:string): Promise<void> {
    try {
        const res= await fetch(url, {signal: AbortSignal.timeout(10_000)});
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
    } catch (error) {
        throw new Error(
            `\n${name} is not reachable at ${url} (${(error as Error).message}). \n` +
            `Is Toolshop running? From the Toolshop folder run: docker compose up -d\n`,
        );
    }   
}

export default async function globalSetup(): Promise<void> {
    await assertReachable('UI', config.baseUrl);
    await assertReachable('API', `${config.apiUrl}/status`);    
}