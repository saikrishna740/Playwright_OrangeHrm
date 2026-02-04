import { Page, Locator, expect } from '@playwright/test';

 export class MyinfoPage {
  readonly page: Page;
  readonly myInfoTab: Locator; 
  readonly firstName:Locator;
  readonly lastName:Locator;
  readonly middleName:Locator;
  readonly saveButton:Locator;


  constructor(page: Page) {
    this.page = page;
    this.myInfoTab = page.getByRole('link', { name: 'My Info' });
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.middleName = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.saveButton = page.locator('form').filter({ hasText: 'Employee Full NameEmployee' }).getByRole('button')
    
  }

  async navigateToMyInfo() {
    await this.myInfoTab.click();
  }

  async verifyPersonalDetails(FirstName: string, MiddleName: string, LastName: string) {
   
    await this.firstName.fill(FirstName);
    await this.middleName.fill(MiddleName);
    await this.lastName.fill(LastName);
    await this.saveButton.click();
  }  
}; 