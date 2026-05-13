import { LoginPage } from './LoginPage.js';
import { InventoryPage } from './InventoryPage.js';
import { CartPage } from './CartPage.js';
import { CheckoutInformationPage } from './CheckoutInformationPage.js';
import { CheckoutOverviewPage } from './CheckoutOverviewPage.js';
import { CheckoutCompletePage } from './CheckoutCompletePage.js';

export class SauceDemoApp {
  constructor(page) {
    this.page = page;
    this.login = new LoginPage(page);
    this.inventory = new InventoryPage(page);
    this.cart = new CartPage(page);
    this.checkoutInformation = new CheckoutInformationPage(page);
    this.checkoutOverview = new CheckoutOverviewPage(page);
    this.checkoutComplete = new CheckoutCompletePage(page);
  }
}
