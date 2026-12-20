const { test } = require('./fixtures/pages.fixture');
const checkoutData = require('./test-data/checkout.data');

async function loginWithBackpack(pages) {
  await pages.loginPage.goto();
  await pages.loginPage.login(checkoutData.credentials.username, checkoutData.credentials.password);
  await pages.inventoryPage.expectLoaded();
  await pages.inventoryPage.addBackpackAndOpenCart();
  await pages.cartPage.expectLoadedWithBackpack();
}

async function reachOverview(pages) {
  await loginWithBackpack(pages);
  await pages.cartPage.continueToCheckout();
  await pages.checkoutInformationPage.expectLoaded();
  await pages.checkoutInformationPage.submit(
    checkoutData.shipping.firstName,
    checkoutData.shipping.lastName,
    checkoutData.shipping.postalCode,
  );
  await pages.checkoutOverviewPage.expectLoaded();
}

test.describe('SauceDemo checkout workflow', () => {
  test('AC1 - cart review shows item details and checkout options', async ({ page, loginPage, inventoryPage, cartPage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC1' });
    await loginWithBackpack({ page, loginPage, inventoryPage, cartPage });
    await cartPage.expectCheckoutOptions();
  });

  test('AC2 - checkout fields are displayed and empty fields are rejected', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC2' });
    await loginWithBackpack({ page, loginPage, inventoryPage, cartPage });
    await cartPage.continueToCheckout();
    await checkoutInformationPage.expectLoaded();
    await checkoutInformationPage.submitEmptyFieldsSequentially();
  });

  test('AC3 - overview shows order summary and totals', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC3' });
    await reachOverview({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage });
    await checkoutOverviewPage.expectBackpackSummary();
    await checkoutOverviewPage.expectActions();
  });

  test('AC4 - finish shows confirmation and returns to products', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage, checkoutCompletePage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC4' });
    await reachOverview({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage });
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.expectComplete();
    await checkoutCompletePage.backToProducts();
  });

  test('AC5 - special-character form data behavior discrepancy', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC5 live behavior' });
    await loginWithBackpack({ page, loginPage, inventoryPage, cartPage });
    await cartPage.continueToCheckout();
    await checkoutInformationPage.expectLoaded();
    await checkoutInformationPage.submit('@#$%', '!@#$', '---');
    await checkoutOverviewPage.expectLoaded();
  });

  test('AC3/AC4 - cancel from overview returns to inventory', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }) => {
    test.info().annotations.push({ type: 'acceptance-criteria', description: 'AC3, AC4' });
    await reachOverview({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage });
    await checkoutOverviewPage.cancelOrder();
  });

  test('Technical - checkout flow remains usable on mobile viewport', async ({ page, loginPage, inventoryPage, cartPage, checkoutInformationPage }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await loginWithBackpack({ page, loginPage, inventoryPage, cartPage });
    await cartPage.continueToCheckout();
    await checkoutInformationPage.expectLoaded();
  });
});
