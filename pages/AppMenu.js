import { expect } from '../fixtures/test.js';

export class AppMenu {
  constructor(page) {
    this.page = page;
    this.menuButton = this.page.getByRole('button', { name: /open menu/i });
    this.allItemsLink = this.page.getByRole('link', { name: 'All Items' });
    this.aboutLink = this.page.getByRole('link', { name: 'About' });
    this.logoutLink = this.page.getByRole('link', { name: 'Logout' });
    this.resetAppStateLink = this.page.getByRole('link', { name: 'Reset App State' });
  }

  async open() {
    await this.menuButton.click();
  }

  async goToAllItems() {
    await this.open();
    await this.allItemsLink.click();
  }

  async openAbout() {
    await this.open();
    await this.aboutLink.click();
  }

  async resetAppState() {
    await this.open();
    await this.resetAppStateLink.click();
  }

  async logout() {
    await this.open();
    await this.logoutLink.click();
  }

  async expectMenuVisible() {
    await expect(this.allItemsLink).toBeVisible();
  }
}
