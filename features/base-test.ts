// fixtures/base-test.ts
import { test as base } from '@playwright/test';
import { RegisterPage } from '../page-objects/pages/RegisterPage';

type TestFixtures = {
  registerPage: RegisterPage;
};

export const test = base.extend<TestFixtures>({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  }
});

export { expect } from '@playwright/test';