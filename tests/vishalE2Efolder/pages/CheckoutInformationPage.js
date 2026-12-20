const { expect } = require('@playwright/test');

class CheckoutInformationPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continue = page.locator('[data-test="continue"]');
    this.cancel = page.locator('[data-test="cancel"]');
    this.error = page.locator('[data-test="error"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await expect(this.firstName).toBeVisible();
    await expect(this.lastName).toBeVisible();
    await expect(this.postalCode).toBeVisible();
  }

  async submit(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continue.click();
  }

  async submitEmptyFieldsSequentially() {
    await this.continue.click();
    await expect(this.error).toContainText('First Name is required');
    await this.firstName.fill('Test');
    await this.continue.click();
    await expect(this.error).toContainText('Last Name is required');
    await this.lastName.fill('Customer');
    await this.continue.click();
    await expect(this.error).toContainText('Postal Code is required');
  }
}

module.exports = { CheckoutInformationPage };
