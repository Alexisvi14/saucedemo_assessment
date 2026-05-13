import { expect } from '../fixtures/test.js';

export class CheckoutInformationPage {
  constructor(page) {
    this.page = page;
    this.title = this.page.getByText('Checkout: Your Information', { exact: true });
    this.firstName = this.page.getByTestId('firstName');
    this.lastName = this.page.getByTestId('lastName');
    this.postalCode = this.page.getByTestId('postalCode');
    this.continueButton = this.page.getByTestId('continue');
    this.cancelButton = this.page.getByTestId('cancel');
    this.errorMessage = this.page.getByTestId('error');
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  async fillForm(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async submit(firstName, lastName, postalCode) {
    await this.fillForm(firstName, lastName, postalCode);
    await this.continue();
  }

  async expectErrorMessage(expected) {
    await expect(this.errorMessage).toContainText(expected);
  }
}
