import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Selectors
  private readonly cartIcon = this.page.locator('[data-testid="cart-icon"]');
  private readonly cartItems = this.page.locator('[data-testid="cart-item"]');
  private readonly cartTotal = this.page.locator('[data-testid="cart-total"]');
  private readonly checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
  private readonly cartQuantity = this.page.locator('[data-testid="cart-quantity"]');

  constructor(page: Page) {
    super(page);
  }

  async getCartItem(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="cart-item-${productId}"]`);
  }

  async getCartItemPrice(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="cart-item-${productId}-price"]`);
  }

  async getCartItemQuantity(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="cart-item-${productId}-quantity"]`);
  }

  async getCartItemTotal(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="cart-item-${productId}-total"]`);
  }

  async clickCheckout() {
    await this.checkoutButton.click();
    await this.waitForPageLoad();
  }

  async getCartTotalValue(): Promise<number> {
    const totalText = await this.cartTotal.textContent();
    return parseFloat(totalText?.replace(/[$,]/g, '') || '0');
  }

  async getCartItemPriceValue(productId: string): Promise<number> {
    const priceElement = await this.getCartItemPrice(productId);
    const priceText = await priceElement.textContent();
    return parseFloat(priceText?.replace(/[$,]/g, '') || '0');
  }

  async getCartItemQuantityValue(productId: string): Promise<number> {
    const quantityElement = await this.getCartItemQuantity(productId);
    const quantityText = await quantityElement.textContent();
    return parseInt(quantityText?.replace(/[^0-9]/g, '') || '0');
  }

  async verifyCartItemVisible(productName: string) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  async verifyCartQuantity(expectedQuantity: string) {
    await expect(this.cartQuantity).toContainText(expectedQuantity);
  }

  async verifyCartTotal(expectedTotal: number) {
    const actualTotal = await this.getCartTotalValue();
    expect(actualTotal).toBe(expectedTotal);
  }

  async calculateExpectedTotal(productPrices: number[]): Promise<number> {
    return productPrices.reduce((sum, price) => sum + price, 0);
  }

  async verifyCartCalculation(productIds: string[]) {
    const productPrices: number[] = [];
    
    for (const productId of productIds) {
      const price = await this.getCartItemPriceValue(productId);
      productPrices.push(price);
    }
    
    const expectedTotal = await this.calculateExpectedTotal(productPrices);
    await this.verifyCartTotal(expectedTotal);
  }

  async removeCartItem(productId: string) {
    const removeButton = this.page.locator(`[data-testid="cart-item-${productId}"] button[data-testid="remove-item"]`);
    await removeButton.click();
    await this.waitForResponse('/cart');
  }

  async updateCartItemQuantity(productId: string, newQuantity: number) {
    const quantityInput = this.page.locator(`[data-testid="cart-item-${productId}-quantity-input"]`);
    await quantityInput.fill(newQuantity.toString());
    await this.waitForResponse('/cart');
  }
}
