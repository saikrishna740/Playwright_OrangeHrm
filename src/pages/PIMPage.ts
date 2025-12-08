import { Page, Locator, expect } from '@playwright/test';

export class PIMPage {
  readonly page: Page;

  readonly addButton: Locator;

  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;
  readonly saveButton: Locator;

  readonly searchButton: Locator;
  readonly firstResultCard: Locator;
  readonly firstResultRow: Locator;
  readonly resultTableRow: Locator;

  readonly rowCheckbox: Locator;
  readonly deleteButton: Locator;
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // ADD EMPLOYEE button
    this.addButton = page.locator('button:has-text("Add")');

    // Add Employee form
    this.firstName = page.locator('input[name="firstName"]');
    this.middleName = page.locator('input[name="middleName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button:has-text("Save"), button[type="submit"]');

    // Search employees
    this.searchButton = page.locator('button:has-text("Search")');
    this.firstResultCard = page.locator('.oxd-table-body .oxd-table-card'); // modern card UI
    this.firstResultRow = page.locator('.oxd-table-row'); // alternate row selector
    this.resultTableRow = page.locator('table tbody tr'); // fallback classic table

    // Delete
    this.rowCheckbox = page.locator('.oxd-table-body .oxd-checkbox-input, .oxd-table-row .oxd-checkbox-input');
    this.deleteButton = page.locator('button:has-text("Delete")');
    this.confirmDeleteButton = page.locator('button:has-text("Yes, Delete")');
  }

  // Direct navigation to PIM employee list
  async gotoPIM() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'networkidle' });
    // wait for PIM page header or table to appear (longer wait to be safe)
    await Promise.race([
      this.page.locator('h6').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {}),
      this.page.locator('.oxd-table-body').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {})
    ]);
  }

  // Create employee and wait for the save to complete
  async addEmployee(first: string, last: string) {
    await this.gotoPIM();

    // Click Add (if not visible, Playwright will throw)
    await this.addButton.first().click();

    // Wait for form fields
    await this.firstName.waitFor({ state: 'visible', timeout: 10000 });

    // Fill and save
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.saveButton.click();

    // Wait briefly for save / backend to finish and then ensure we're either on personal details or back to list
    await Promise.race([
      this.page.locator('h6:has-text("Personal")').waitFor({ state: 'visible', timeout: 10000 }).catch(() => {}),
      this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 10000 }).catch(() => {})
    ]).catch(() => { /* ignore */ });

    // Give small buffer for record to be searchable from list (helps avoid race)
    await this.page.waitForTimeout(1200);
  }

  // Robust search: uses the first 'Type for hints...' input inside filters
  async searchEmployee(name: string) {
    await this.gotoPIM();

    const employeeNameInput = this.page
      .locator('div.oxd-input-group input[placeholder="Type for hints..."]')
      .first();

    await employeeNameInput.waitFor({ state: 'visible', timeout: 10000 });
    await employeeNameInput.fill('');
    await employeeNameInput.fill(name);

    await this.searchButton.click();

    // Wait for either any result or "No Records Found" -- longer timeout to be resilient
    await Promise.race([
      this.firstResultCard.first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {}),
      this.firstResultRow.first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {}),
      this.resultTableRow.first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {}),
      this.page.locator('text=No Records Found').waitFor({ state: 'visible', timeout: 15000 }).catch(() => {})
    ]);
  }

  // Delete first result (if exists)
  async deleteFirstEmployee() {
    await this.rowCheckbox.first().waitFor({ state: 'visible', timeout: 8000 });
    await this.rowCheckbox.first().click();
    await this.deleteButton.click();
    await this.confirmDeleteButton.click();
    await this.page.waitForTimeout(1000);
  }

  // Return the first visible result's text or 'No Records Found'
  async getFirstResultText(): Promise<string> {
    // Prefer the modern card -> then row -> then table row
    if (await this.firstResultCard.count() > 0) {
      const visible = await this.firstResultCard.filter({ has: this.page.locator(':scope') }).count(); // placeholder; just ensure visible
      try {
        await this.firstResultCard.first().waitFor({ state: 'visible', timeout: 10000 });
        return (await this.firstResultCard.first().innerText()) || '';
      } catch {
        // continue to other selectors
      }
    }

    if (await this.firstResultRow.count() > 0) {
      try {
        await this.firstResultRow.first().waitFor({ state: 'visible', timeout: 10000 });
        return (await this.firstResultRow.first().innerText()) || '';
      } catch {
        // continue
      }
    }

    if (await this.resultTableRow.count() > 0) {
      try {
        await this.resultTableRow.first().waitFor({ state: 'visible', timeout: 10000 });
        return (await this.resultTableRow.first().innerText()) || '';
      } catch {
        // continue
      }
    }

    // Fallback: check 'No Records Found'
    if (await this.page.locator('text=No Records Found').count() > 0) {
      return 'No Records Found';
    }

    // If nothing matched, wait a bit and try again once
    await this.page.waitForTimeout(1000);

    // final attempt (try any of them)
    const any = await this.page.locator('.oxd-table-body .oxd-table-card, .oxd-table-row, table tbody tr').first();
    try {
      await any.waitFor({ state: 'visible', timeout: 5000 });
      return (await any.innerText()) || '';
    } catch {
      return 'No Records Found';
    }
  }
}
