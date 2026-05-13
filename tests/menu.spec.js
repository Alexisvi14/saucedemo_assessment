import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';

const primaryProductName = 'Sauce Labs Backpack';

test.describe('Menu and session management', {
  tag: '@menu'
}, () => {
  test('logs out from the burger menu', async ({ app, page }) => {
    await app.login.goto();
    await app.login.loginAs(users.standard);
    await app.inventory.expectLoaded();

    await app.inventory.logout();
    await app.login.expectLoginForm();
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('reset app state clears the cart badge and keeps the user on inventory', async ({ app, page }) => {
    await app.login.goto();
    await app.login.loginAs(users.standard);
    await app.inventory.expectLoaded();

    await app.inventory.addProductByName(primaryProductName);
    await app.inventory.expectCartCount(1);

    await app.inventory.menu.resetAppState();
    await expect(page).toHaveURL(/inventory\.html/);
    await app.inventory.expectLoaded();
    await app.inventory.expectCartCount(0);
  });
});
