import { test, expect } from '@playwright/test';
import { config } from '../../src/config/env';
import { buildUser } from '../../src/data/user.builder';

test.describe('Framework sanity', { tag: '@smoke'}, () => {
    test('config exposes valid URLs', () => {
     expect(config.baseUrl).toMatch(/^https?:\/\//);
     expect(config.apiUrl).toMatch(/^https?:\/\//);     
 });

    test('user builder generates unique users and honours overrides', ()=> {
        const a= buildUser();
        const b= buildUser({ first_name: 'Custom' });
        expect(a.email).not.toBe(b.email);
        expect(b.first_name).toBe('Custom');
    });
});
