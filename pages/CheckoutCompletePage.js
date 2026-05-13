import { expect } from '../fixtures/test.js';

export class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    this.title = this.page.getByText('Checkout: Complete!', { exact: true });
    this.completeHeader = this.page.getByTestId('complete-header');
    this.completeText = this.page.getByTestId('complete-text');
    this.backHomeButton = this.page.getByTestId('back-to-products');
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
    await expect(this.completeHeader).toContainText('Thank you for your order!');
    await expect(this.backHomeButton).toBeVisible();
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}
