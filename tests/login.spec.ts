import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { validUser, invalidUser } from '../utils/test-data';


// Save storage state after successful login so other tests can reuse it
test('successful login stores session', async ({ page, context }) => {
const login = new LoginPage(page);
await login.goto();
await login.login(validUser.username, validUser.password);
await expect(page).toHaveURL(/dashboard|home/);
// optionally assert specific element on dashboard
await expect(page.locator('text=Welcome')).toBeVisible();
// Save storage state to a file
await context.storageState({ path: 'storageState.json' });
});


test('invalid login shows error', async ({ page }) => {
const login = new LoginPage(page);
await login.goto();
await login.login(invalidUser.username, invalidUser.password);
await expect(login.getError()).resolves.toContain('Invalid');
});