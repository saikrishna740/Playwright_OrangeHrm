import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly profileMenu: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutButton = page.locator('a:has-text("Logout")');
  }

  async logout() {
    await this.profileMenu.click();
    await this.logoutButton.click();
  }
}
