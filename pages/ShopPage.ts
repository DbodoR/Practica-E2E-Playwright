import { Page, Locator, expect } from '@playwright/test';

export class ShopPage {
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly checkoutBtn: Locator;

  constructor(private readonly page: Page) {
    this.cartIcon = page.locator('#shoppingCartLink');
    this.cartBadge = page.locator('#shoppingCartLink .cart');
    this.checkoutBtn = page.locator('#checkOutButton');
  }

  async goto() {
    await this.page.goto('/');
  }

  async selectCategory(categoryId: 'speakersImg' | 'tabletsImg' | 'laptopsImg' | 'miceImg' | 'headphonesImg') {
    await this.page.locator(`#${categoryId}`).click();
  }

  async selectProductByName(productName: string) {
    await this.page
      .locator('a.productName', { hasText: productName })
      .first()
      .click();
  }

  async addToCart() {
    await this.page.locator('button[name="save_to_cart"]').click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
    await expect(this.page.locator('#orderPayment')).toBeVisible();
  }
}