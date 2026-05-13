import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { primaryProductName } from '../data/checkout.js';

async function loginToInventory(app) {
  await app.login.goto();
  await app.login.loginAs(users.standard);
  await app.inventory.expectLoaded();
}

test.describe('Inventory and cart entry points', {
  tag: '@inventory'
}, () => {
  test('sorts products by name A to Z', async ({ app }) => {
    await loginToInventory(app);

    await app.inventory.sortBy('az');
    await app.inventory.expectProductNamesSortedAsc();
  });

  test('sorts products by name Z to A', async ({ app }) => {
    await loginToInventory(app);

    await app.inventory.sortBy('za');
    await app.inventory.expectProductNamesSortedDesc();
  });

  test('sorts products by price low to high', async ({ app }) => {
    await loginToInventory(app);

    await app.inventory.sortBy('lohi');
    await app.inventory.expectPricesSortedAsc();
  });

  test('adds a product to cart and updates the badge', async ({ app }) => {
    await loginToInventory(app);

    await app.inventory.addProductByName(primaryProductName);
    await app.inventory.expectCartCount(1);
  });

  test('opens product detail from inventory', async ({ app, page }) => {
    await loginToInventory(app);

    await app.inventory.openProductDetail(primaryProductName);
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.getByText(primaryProductName, { exact: true })).toBeVisible();
  });

  test('cross-user scenario: problem_user starts with a clean cart after a standard_user logout', {
      annotation: [
        {
          type: 'bug',
          description: 'Known SauceDemo problem_user UI inconsistency'
        },
        {
          type: 'evidence',
          description: 'bug-evidence/cross_user.md'
        }
      ]
    }, async ({ app, page }) => {
    test.fail(true, 'Known issue documented in evidence');

    await loginToInventory(app);
    await app.inventory.addProductByName(primaryProductName);
    await app.inventory.expectCartCount(1);

    await app.inventory.logout();
    await app.login.expectLoginForm();

    await app.login.loginAs(users.problem);
    await app.inventory.expectLoaded();
    await app.inventory.expectCartCount(0);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
