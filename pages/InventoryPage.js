import { expect } from '../fixtures/test.js';
import { AppMenu } from './AppMenu.js';

export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = this.page.getByText('Products', { exact: true });
    this.sortSelect = this.page.getByRole('combobox');
    this.cartLink = this.page.locator('.shopping_cart_link');
    this.cartBadge = this.page.locator('.shopping_cart_badge');
    this.inventoryItems = this.page.locator('.inventory_item');
    this.menu = new AppMenu(page);
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    await this.menu.open();
  }

  async logout() {
    await this.menu.logout();
  }

  async addProductByName(productName) {
    const card = this.productCardByName(productName);
    await card.getByRole('button', { name: /add to cart/i }).click();
  }

  async removeProductByName(productName) {
    const card = this.productCardByName(productName);
    await card.getByRole('button', { name: /remove/i }).click();
  }

  async openProductDetail(productName) {
    await this.productLinkByName(productName).click();
  }

  async sortBy(option) {
    await this.sortSelect.selectOption(option);
  }

  async productNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async productPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map((value) => Number(value.replace('$', '')));
  }

  async cartCount() {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }

    const text = await this.cartBadge.textContent();
    return Number(text || '0');
  }

  async expectCartCount(expected) {
    expect(await this.cartCount()).toBe(expected);
  }

  async expectProductNamesSortedAsc() {
    const names = await this.productNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  }

  async expectProductNamesSortedDesc() {
    const names = await this.productNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  }

  async expectPricesSortedAsc() {
    const prices = await this.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  }

  productCardByName(productName) {
    return this.page.locator('.inventory_item').filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  productLinkByName(productName) {
    return this.productCardByName(productName)
    .getByTestId(/title-link$/);
    // const card = this.productCardByName(productName);
    // return card.getByRole('link', { name: productName, exact: true });
  }
}
