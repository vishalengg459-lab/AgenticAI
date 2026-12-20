const { expect } = require('@playwright/test');

class InventoryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addBackpackAndOpenCart() {
    await this.addBackpack.click();
    await this.cartLink.click();
    await this.page.waitForURL(/cart\.html/);
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.heading).toHaveText('Products');
  }
}

module.exports = { InventoryPage };
