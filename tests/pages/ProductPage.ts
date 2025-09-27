import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // Selectors
  private readonly productGrid = this.page.locator('[data-testid="product-grid"]');
  private readonly brandFilters = this.page.locator('[data-testid="brand-filters"]');
  private readonly productCount = this.page.locator('[data-testid="product-count"]');

  constructor(page: Page) {
    super(page);
  }

  async getProductById(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="product-${productId}"]`);
  }

  async getProductPrice(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="product-${productId}-price"]`);
  }

  async getAddToCartButton(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="product-${productId}"] button[data-testid="add-to-cart"]`);
  }

  async getAddToFavoritesButton(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="product-${productId}"] button[data-testid="add-to-favorites"]`);
  }

  async addProductToCart(productId: string) {
    const addToCartButton = await this.getAddToCartButton(productId);
    await addToCartButton.click();
    await this.waitForResponse('/cart');
  }

  async addProductToFavorites(productId: string) {
    const addToFavoritesButton = await this.getAddToFavoritesButton(productId);
    await addToFavoritesButton.click();
    await this.waitForResponse('/favorites');
  }

  async getProductPriceValue(productId: string): Promise<number> {
    const priceElement = await this.getProductPrice(productId);
    const priceText = await priceElement.textContent();
    return parseFloat(priceText?.replace(/[$,]/g, '') || '0');
  }

  async selectBrandFilter(brand: string) {
    const brandCheckbox = this.page.locator(`[data-testid="brand-${brand.toLowerCase()}"]`);
    await brandCheckbox.click();
    await this.waitForPageLoad();
  }

  async verifyProductVisible(productName: string) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  async verifyProductImageVisible(productName: string) {
    await expect(this.page.getByRole('img', { name: productName })).toBeVisible();
  }

  async getProductCount(): Promise<string> {
    return await this.productCount.textContent() || '';
  }

  async verifyProductCount(expectedCount: string) {
    await expect(this.productCount).toContainText(expectedCount);
  }
}
