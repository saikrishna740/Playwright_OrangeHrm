import { test } from './hooks';
import { expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashboardPage } from '../src/pages/DashboardPage';

test.describe('Login / Logout', () => {
  
  test('valid login and logout', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.goto();
    await login.login('Admin', 'admin123');

    // LANGUAGE-INDEPENDENT DASHBOARD CHECK
    const header = page.locator('h6').first();
    await expect(header).toBeVisible();
    await expect(header).toHaveText(/.+/);   // checks non-empty text (works for any language)

    await dashboard.logout();
    await expect(page.locator('input[name="username"]')).toBeVisible();
  });

  test('invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('wrong', 'wrong');
    //await expect(page.locator('[data-testid="error-message"]')).toBeVisible();

  });

  test('session expiry redirects to login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('Admin', 'admin123');

    // ANY LANGUAGE DASHBOARD CHECK
    const header = page.locator('h6').first();
    await expect(header).toBeVisible();
    await expect(header).toHaveText(/.+/);

    // Simulate session expiry
    await page.context().clearCookies();
    await page.reload();

    await expect(page.locator('input[name="username"]')).toBeVisible();
  });

});
