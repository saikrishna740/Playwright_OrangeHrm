import { test } from './hooks';
import { expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { PIMPage } from '../src/pages/PIMPage';
import employees from '../data/employees.json'; 

test.describe('PIM Module - Employee CRUD', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('Admin', 'admin123');

    // LANGUAGE-INDEPENDENT DASHBOARD CHECK
    const header = page.locator('h6').first();
    await expect(header).toBeVisible();
    await expect(header).toHaveText(/.+/);
  });

  for (const emp of employees) {

    test(`Create & verify employee ${emp.firstName} ${emp.lastName}`, async ({ page }) => {
      const pim = new PIMPage(page);

      await pim.gotoPIM();
      await pim.addEmployee(emp.firstName, emp.lastName);

      // Search & validate
      await pim.gotoPIM();
      await pim.searchEmployee(`${emp.firstName} ${emp.lastName}`);

      const result = await pim.getFirstResultText();
      expect(result).toContain(emp.firstName);
      expect(result).toContain(emp.lastName);
    });

  }

});
