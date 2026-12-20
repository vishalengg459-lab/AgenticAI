const { expect } = require('@playwright/test');

class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.item = page.locator('[data-test="inventory-item"]');
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.cancel = page.locator('[data-test="cancel"]');
    this.finish = page.locator('[data-test="finish"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async expectBackpackSummary() {
    await expect(this.item).toContainText('Sauce Labs Backpack');
    await expect(this.item).toContainText('$29.99');
    await expect(this.subtotal).toContainText('29.99');
    await expect(this.tax).toContainText('2.40');
    await expect(this.total).toContainText('32.39');
  }

  async expectActions() {
    await expect(this.cancel).toBeVisible();
    await expect(this.finish).toBeVisible();
  }

  async finishOrder() {
    await this.finish.click();
  }

  async cancelOrder() {
    await this.cancel.click();
    await expect(this.page).toHaveURL(/inventory\.html/);
  }
}

module.exports = { CheckoutOverviewPage };
