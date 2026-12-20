const { expect } = require('@playwright/test');

class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.backHome = page.locator('[data-test="back-to-products"]');
  }

  async expectComplete() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async backToProducts() {
    await this.backHome.click();
    await expect(this.page).toHaveURL(/inventory\.html/);
  }
}

module.exports = { CheckoutCompletePage };
