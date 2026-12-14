import { test, expect } from '@playwright/test';
import { login } from './helpers';

function generateUniqueProductName(prefix: string): string {
  return `${prefix}-${Date.now()}`;
}

test.describe('CommitQuality E2E', () => {
  test('Сброс фильтрации возвращает полный список продуктов', async ({ page }) => {
    await login(page);
    await page.goto('/');

    const filterInput = page.locator('input[placeholder="Filter by product name"]');
    const filterButton = page.getByRole('button', { name: /filter/i });
    const resetButton = page.getByRole('button', { name: /reset/i });
    const productRows = page.locator('table tbody tr');

    await filterInput.fill('Product 1');
    await filterButton.click();
    await expect(productRows.first()).toContainText('Product 1');

    await resetButton.click();

    await expect(filterInput).toBeEmpty();
    await expect(page.locator('table tbody')).toContainText('Product 2');
  });

  test('Дата поступления сохраняется и отображается', async ({ page }) => {
    await login(page);

    const productName = generateUniqueProductName('DateTest');
    const testDate = '2024-05-20';

    await page.goto('/add-product');
    await page.getByLabel(/name/i).fill(productName);
    await page.getByLabel(/price/i).fill('99.99');
    await page.getByLabel(/date stocked/i).fill(testDate);
    await page.getByRole('button', { name: /submit|add/i }).click();
    await page.waitForURL(/\/products$/);

    const productRow = page.locator('table tbody tr', { hasText: productName });
    await expect(productRow).toContainText(testDate);
  });

  test('Отрицательная цена не добавляет продукт', async ({ page }) => {
    await login(page);

    const productName = generateUniqueProductName('NegativePrice');

    await page.goto('/add-product');
    await page.getByLabel(/name/i).fill(productName);
    await page.getByLabel(/price/i).fill('-50');
    await page.getByLabel(/date stocked/i).fill('2024-05-20');
    await page.getByRole('button', { name: /submit|add/i }).click();
    await page.goto('/');

    const productRow = page.locator('table tbody tr', { hasText: productName });
    await expect(productRow).toHaveCount(0);
  });
});
