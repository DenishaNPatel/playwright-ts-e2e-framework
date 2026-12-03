import AxeBuilder from '@axe-core/playwright';
import { expect, Page, TestInfo } from '@playwright/test';

interface A11yOptions {
    disableRules?: string[];
}

export async function expectNoSeriousA11yViolations(
    page: Page,
    testInfo: TestInfo,
    options: A11yOptions = {},
): Promise<void> {
    const results= await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .disableRules(options.disableRules ?? [])
    .analyze();

    await testInfo.attach('axe-violations', {
        body: JSON.stringify(results.violations, null, 2),
        contentType: 'application/json',
    });

    const blocking= results.violations
    .filter((v) => v.impact === 'critical' || v.impact === 'serious')
    .map((v) => `${v.id} (${v.impact}): ${v.nodes.length} element(s) `);

    expect(blocking, 'critical/serious accessibility violations').toEqual([]);    
}