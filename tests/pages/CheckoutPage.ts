import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  state: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  // Selectors
  private readonly productDetails = this.page.locator('[data-testid="checkout-product-details"]');
  private readonly productPrice = this.page.locator('[data-testid="checkout-product-price"]');
  private readonly cartTotal = this.page.locator('[data-testid="cart-total"]');
  private readonly firstNameInput = this.page.getByRole('textbox', { name: 'First Name' });
  private readonly lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' });
  private readonly addressInput = this.page.getByRole('textbox', { name: 'Address' });
  private readonly stateInput = this.page.getByRole('textbox', { name: 'State/Province' });
  private readonly postalCodeInput = this.page.getByRole('textbox', { name: 'Postal Code' });
  private readonly submitButton = this.page.getByRole('button', { name: 'Submit' });
  private readonly orderSuccessMessage = this.page.locator('[data-testid="order-success-message"]');
  private readonly orderNumber = this.page.locator('[data-testid="order-number"]');
  private readonly downloadReceiptButton = this.page.getByText('Download order receipt');
  private readonly continueShoppingButton = this.page.getByRole('button', { name: 'Continue Shopping »' });

  constructor(page: Page) {
    super(page);
  }

  async verifyProductDetails(productName: string) {
    await expect(this.page.getByRole('heading', { name: productName })).toBeVisible();
  }

  async verifyProductPrice(expectedPrice: string) {
    await expect(this.productPrice).toContainText(expectedPrice);
  }

  async verifyCartTotal(expectedTotal: string) {
    await expect(this.cartTotal).toContainText(expectedTotal);
  }

  async fillShippingAddress(address: ShippingAddress) {
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    await this.addressInput.fill(address.address);
    await this.stateInput.fill(address.state);
    await this.postalCodeInput.fill(address.postalCode);
  }

  async submitOrder() {
    await this.submitButton.click();
    await this.waitForPageLoad();
  }

  async verifyOrderSuccess() {
    await expect(this.orderSuccessMessage).toContainText('Your Order has been successfully placed.');
  }

  async getOrderNumber(): Promise<string> {
    const orderNumberText = await this.orderNumber.textContent();
    return orderNumberText || '';
  }

  async downloadOrderReceipt() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadReceiptButton.click();
    const download = await downloadPromise;
    return download;
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.waitForPageLoad();
  }

  async completeOrderFlow(productName: string, expectedPrice: string, address: ShippingAddress) {
    await this.verifyProductDetails(productName);
    await this.verifyProductPrice(expectedPrice);
    await this.fillShippingAddress(address);
    await this.submitOrder();
    await this.verifyOrderSuccess();
  }

  async verifyOrderNumberGenerated() {
    const orderNumber = await this.getOrderNumber();
    expect(orderNumber).toBeTruthy();
    expect(orderNumber).toMatch(/^\d+$/);
  }
}
