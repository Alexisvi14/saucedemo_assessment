import { expect } from '../fixtures/test.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = this.page.getByTestId('username');
    this.password = this.page.getByTestId('password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
    this.errorMessage = this.page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async loginAs(user) {
    await this.login(user.username, user.password);
  }

  async expectLoginForm() {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async expectErrorMessage(expected) {
    await expect(this.errorMessage).toContainText(expected);
  }
}
