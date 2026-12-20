class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkout = page.locator('[data-test="checkout"]');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.cartItem = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continue = page.locator('[data-test="continue"]');
    this.cancel = page.locator('[data-test="cancel"]');
    this.error = page.locator('[data-test="error"]');
    this.overviewItem = page.locator('[data-test="inventory-item"]');
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finish = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.backHome = page.locator('[data-test="back-to-products"]');
  }

  async openFromCart() {
    await this.checkout.click();
  }

  async enterInformation(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continue.click();
  }
}

module.exports = { CheckoutPage };
