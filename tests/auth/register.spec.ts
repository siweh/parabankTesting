import { test, expect } from '../../features/base-test';
import { testUser } from '../../Data/testUser';

test.describe('Registration Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/parabank/register.htm');
});

test('user sees welcome message after registration', async ({ registerPage }) => {
  await registerPage.register(testUser);
  await registerPage.expectSuccessMessage();
});

});