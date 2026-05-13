import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { checkoutUser, primaryProductName } from '../data/checkout.js';

async function goToCheckoutInformation(app, page) {
  await app.login.goto();
  await app.login.loginAs(users.standard);
  await app.inventory.expectLoaded();
  await app.inventory.addProductByName(primaryProductName);
  await app.inventory.openCart();
  await app.cart.expectLoaded();
  await app.cart.checkout();
  await app.checkoutInformation.expectLoaded();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
}

test.describe('Checkout flow', {
  tag: '@checkout'
}, () => {
  test('shows validation error when first name is missing', async ({ app }) => {
    await goToCheckoutInformation(app, app.page);

    await app.checkoutInformation.fillForm('', checkoutUser.lastName, checkoutUser.postalCode);
    await app.checkoutInformation.continue();
    await app.checkoutInformation.expectErrorMessage('First Name is required');
  });

  test('shows validation error when last name is missing', async ({ app }) => {
    await goToCheckoutInformation(app, app.page);

    await app.checkoutInformation.fillForm(checkoutUser.firstName, '', checkoutUser.postalCode);
    await app.checkoutInformation.continue();
    await app.checkoutInformation.expectErrorMessage('Last Name is required');
  });

  test('shows validation error when postal code is missing', async ({ app }) => {
    await goToCheckoutInformation(app, app.page);

    await app.checkoutInformation.fillForm(checkoutUser.firstName, checkoutUser.lastName, '');
    await app.checkoutInformation.continue();
    await app.checkoutInformation.expectErrorMessage('Postal Code is required');
  });

  test('completes checkout successfully', async ({ app, page }) => {
    await goToCheckoutInformation(app, page);

    await app.checkoutInformation.submit(checkoutUser.firstName, checkoutUser.lastName, checkoutUser.postalCode);
    await app.checkoutOverview.expectLoaded();
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await app.checkoutOverview.finish();
    await app.checkoutComplete.expectLoaded();
    await expect(page).toHaveURL(/checkout-complete\.html/);
  });

  test('cancel from checkout information returns to cart', async ({ app, page }) => {
    await goToCheckoutInformation(app, page);

    await app.checkoutInformation.cancel();
    await expect(page).toHaveURL(/cart\.html/);
    await app.cart.expectLoaded();
  });

  test('back home from checkout complete returns to inventory', async ({ app, page }) => {
    await goToCheckoutInformation(app, page);

    await app.checkoutInformation.submit(checkoutUser.firstName, checkoutUser.lastName, checkoutUser.postalCode);
    await app.checkoutOverview.finish();
    await app.checkoutComplete.backHome();

    await expect(page).toHaveURL(/inventory\.html/);
    await app.inventory.expectLoaded();
  });
});
