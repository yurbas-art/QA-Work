import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { BasePage } from '../pages/BasePage';

interface PageCase {
    name: string;
    path: string;
}

const cases: PageCase[] = JSON.parse(
    readFileSync('data/page-cases.json', 'utf-8')
);

test.describe('Data-driven page tests', () => {
    for (const testCase of cases) {
        test(`Проверка: ${testCase.name}`, async ({ page }) => {
            const basePage = new BasePage(page);

            await basePage.open(testCase.path);

            await expect(page.locator('h1')).toBeVisible();
        });
    }
});
