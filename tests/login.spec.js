import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';

test.describe('Login', {
  tag: '@login'
}, () => {
  test('allows a standard user to log in', async ({ app, page }) => {
    await app.login.goto();
    await app.login.loginAs(users.standard);

    await app.inventory.expectLoaded();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('shows an error for a locked out user', async ({ app }) => {
    await app.login.goto();
    await app.login.loginAs(users.lockedOut);

    await app.login.expectErrorMessage('Sorry, this user has been locked out.');
    await app.login.expectLoginForm();
  });

  test('shows an error for empty credentials', async ({ app }) => {
    await app.login.goto();
    await app.login.login('', '');

    await app.login.expectErrorMessage('Username is required');
    await app.login.expectLoginForm();
  });

  test('shows an error for an invalid password', async ({ app }) => {
    await app.login.goto();
    await app.login.login('standard_user', 'wrong_password');

    await app.login.expectErrorMessage('Username and password do not match any user in this service');
    await app.login.expectLoginForm();
  });
});
