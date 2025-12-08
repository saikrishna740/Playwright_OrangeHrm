import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text'); // Correct error message selector
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'networkidle' });
    await this.username.waitFor({ state: 'visible' });
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async assertLoggedIn() {
    await expect(this.page.locator('h6')).toBeVisible();
  }

  async getErrorText() {
    return await this.errorMessage.textContent();
  }
}
