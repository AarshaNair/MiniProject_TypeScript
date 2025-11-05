import { test, expect } from '@playwright/test';


test('homepage has expected title and visible elements', async ({ page, baseURL }) => {
await page.goto('/');
await expect(page).toHaveTitle(/Example Domain|Welcome/);
await expect(page.locator('h1')).toBeVisible();
});