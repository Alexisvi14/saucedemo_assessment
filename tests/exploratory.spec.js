import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { primaryProductName } from '../data/checkout.js';

test('exploratory: problem_user reaches inventory with six products rendered', async ({ app, page }) => {
  await app.login.goto();
  await app.login.loginAs(users.problem);

  await app.inventory.expectLoaded();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(app.inventory.inventoryItems).toHaveCount(6);
});

test('exploratory: error_user can enter the checkout information flow', async ({ app, page }) => {
  await app.login.goto();
  await app.login.loginAs(users.error);

  await app.inventory.expectLoaded();
  await app.inventory.addProductByName(primaryProductName);
  await app.inventory.openCart();
  await app.cart.checkout();

  await expect(page).toHaveURL(/checkout-step-one\.html/);
});
