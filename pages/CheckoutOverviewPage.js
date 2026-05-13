import { expect } from '../fixtures/test.js';

export class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.title = this.page.getByText('Checkout: Overview', { exact: true });
    this.itemTotal = this.page.getByText(/Item total:/i);
    this.tax = this.page.getByText(/Tax:/i);
    this.total = this.page.getByText(/Total:/i);
    this.finishButton = this.page.getByTestId('finish');
    this.cancelButton = this.page.getByTestId('cancel');
    this.summaryItems = this.page.locator('.cart_item');
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
    await expect(this.summaryItems.first()).toBeVisible();
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async itemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }
}
