import { expect, Page } from '@playwright/test';
import { User } from '../../Data/User';
import { BasePage } from './base-page';
 
 export class RegisterPage extends BasePage {
  constructor(readonly page: Page) {
    super(page);
  }

//   async goto() {
//     await this.page.goto('/parabank/register.htm');
//     // https://parabank.parasoft.com/parabank/register.htm
//   }

//   get pageTitle() {
//     return this.page.locator('h1');
//   }

  async register(user: User){
    await this.page.locator("//input[@id='customer.firstName']").fill(user.firstName);
    await this.page.locator("//input[@id='customer.lastName']").fill(user.lastName);
    await this.page.locator("//input[@id='customer.address.street']").fill(user.address);
    await this.page.locator("//input[@id='customer.address.city']").fill(user.city);
    await this.page.locator("//input[@id='customer.address.state']").fill(user.state);
    await this.page.locator("//input[@id='customer.address.zipCode']").fill(user.zip);
    await this.page.locator("//input[@id='customer.phoneNumber']").fill(user.password);
    await this.page.locator("//input[@id='customer.ssn']").fill(user.ssn);
    await this.page.locator("//input[@id='customer.username']").fill(user.username);
    await this.page.locator("//input[@id='customer.password']").fill(user.password);
    await this.page.locator('#repeatedPassword').fill(user.confirmPassword);

    await this.page.locator("//input[@value='Register']").click();
  }

   async expectSuccessMessage() {
    const successLocator = this.page.locator("div[id='rightPanel'] p");
    await expect(successLocator).toContainText(
      "Your account was created successfully. You are now logged in."
    );
  }

//    async isLoginButtonVisible(): Promise<boolean> {
//     return await this.loginButton.isVisible();
//   }
}
