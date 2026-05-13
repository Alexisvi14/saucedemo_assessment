import { expect } from '../fixtures/test.js';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.title = this.page.getByText('Your Cart', { exact: true });
    this.continueShoppingButton = this.page.getByRole('button', { name: /continue shopping/i });
    this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
    this.cartItems = this.page.locator('.cart_item');
    this.itemNames = this.page.locator('.inventory_item_name');
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async removeItemByName(productName) {
    const item = this.cartItemByName(productName);
    await item.getByRole('button', { name: /remove/i }).click();
  }

  async itemCount() {
    return await this.cartItems.count();
  }

  async itemNamesList() {
    return await this.itemNames.allTextContents();
  }

  async expectEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async expectContains(productName) {
    await expect(this.cartItemByName(productName)).toBeVisible();
  }

  cartItemByName(productName) {
    return this.page.locator('.cart_item').filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }
}
