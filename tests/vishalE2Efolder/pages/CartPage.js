const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.item = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.checkout = page.locator('[data-test="checkout"]');
  }

  async expectLoadedWithBackpack() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.item).toContainText('Sauce Labs Backpack');
    await expect(this.item).toContainText('carry.allTheThings()');
    await expect(this.item).toContainText('$29.99');
    await expect(this.item).toContainText('1');
  }

  async expectCheckoutOptions() {
    await expect(this.continueShopping).toBeVisible();
    await expect(this.checkout).toBeVisible();
  }

  async continueToCheckout() {
    await this.checkout.click();
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }
}

module.exports = { CartPage };
