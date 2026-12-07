import { test as base, expect } from '@playwright/test';
import { ShopPage } from '../pages/ShopPage';

type TestFixtures = {
  shopPage: ShopPage;
};

export const test = base.extend<TestFixtures>({
  shopPage: async ({ page }, use) => {
    const shopPage = new ShopPage(page);
    await shopPage.goto();
    await use(shopPage);
  },
});

export { expect };