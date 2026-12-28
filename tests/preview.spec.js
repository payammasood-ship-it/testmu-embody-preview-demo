import { execSync } from 'node:child_process';
import { test, expect } from '@playwright/test';

test('the preview is this commit', async ({ page }) => {
  const head = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
  await page.goto('/');
  await expect(page.getByTestId('build')).toContainText(`commit ${head.slice(0, 7)}`);
});

test('the store opens with an empty cart', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Brewly' })).toBeVisible();
  await expect(page.getByTestId('cart-total')).toHaveText('$0.00');
});

test('two bags of Kenya AA cost $25.00', async ({ page }) => {
  await page.goto('/');
  const add = page.getByRole('button', { name: 'Add Kenya AA' });
  await add.click();
  await add.click();
  await expect(page.getByTestId('cart-total')).toHaveText('$25.00');
});

test('a $25.00 order gets free delivery', async ({ page }) => {
  await page.goto('/');
  const add = page.getByRole('button', { name: 'Add Kenya AA' });
  await add.click();
  await add.click();
  await expect(page.getByTestId('delivery')).toHaveText('Delivery: free');
});
