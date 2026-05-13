import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { primaryProductName } from '../data/checkout.js';

async function loginAddAndOpenCart(app, page) {
  await app.login.goto();
  await app.login.loginAs(users.standard);
  await app.inventory.expectLoaded();
  await app.inventory.addProductByName(primaryProductName);
  await app.inventory.openCart();
  await app.cart.expectLoaded();
  await expect(page).toHaveURL(/cart\.html/);
}

test.describe('Cart behavior', {
  tag: '@cart'
}, () => {
  test('shows added item in the cart', async ({ app }) => {
    await loginAddAndOpenCart(app, app.page);
    await app.cart.expectContains(primaryProductName);
    expect(await app.cart.itemCount()).toBe(1);
  });

  test('removes item from cart', async ({ app }) => {
    await loginAddAndOpenCart(app, app.page);

    await app.cart.removeItemByName(primaryProductName);
    await app.cart.expectEmpty();
  });

  test('continue shopping returns to inventory without losing the cart state in session', async ({ app, page }) => {
    await loginAddAndOpenCart(app, page);

    await app.cart.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
    await app.inventory.expectLoaded();
    await app.inventory.expectCartCount(1);
  });

  test('opening cart with no items shows an empty cart page', async ({ app, page }) => {
    await app.login.goto();
    await app.login.loginAs(users.standard);
    await app.inventory.expectLoaded();

    await app.inventory.openCart();
    await app.cart.expectLoaded();
    await expect(page).toHaveURL(/cart\.html/);
    expect(await app.cart.itemCount()).toBe(0);
  });
});
