import { expect, test } from '@playwright/test';

test('supports cart actions, persistence across navigation and reload, and theme toggle', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /catalog/iu })).toBeVisible();

  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  await expect(page.getByRole('button', { name: /cart \(1\) — \$120/iu })).toBeVisible();

  await page.getByRole('button', { name: /cart \(1\)/iu }).click();
  await page.getByRole('button', { name: '+' }).click();
  await expect(page.getByRole('button', { name: /cart \(2\) — \$240/iu })).toBeVisible();

  await page.getByRole('link', { name: /about/iu }).click();
  await expect(page.getByRole('heading', { name: /about mini-shop/iu })).toBeVisible();
  await expect(page.getByRole('button', { name: /cart \(2\) — \$240/iu })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('button', { name: /cart \(2\) — \$240/iu })).toBeVisible();

  await page.getByRole('button', { name: /theme: dark/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
