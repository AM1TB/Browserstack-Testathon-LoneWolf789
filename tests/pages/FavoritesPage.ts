import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class FavoritesPage extends BasePage {
  // Selectors
  private readonly favoritesLink = this.page.getByRole('link', { name: 'Favourites' });
  private readonly favoritesItems = this.page.locator('[data-testid="favorite-item"]');
  private readonly emptyFavoritesMessage = this.page.locator('[data-testid="empty-favorites"]');

  constructor(page: Page) {
    super(page);
  }

  async navigateToFavorites() {
    await this.favoritesLink.click();
    await this.waitForPageLoad();
  }

  async getFavoriteItem(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="favorite-item-${productId}"]`);
  }

  async getFavoriteItemImage(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="favorite-item-${productId}"] img`);
  }

  async getFavoriteItemName(productId: string): Promise<Locator> {
    return this.page.locator(`[data-testid="favorite-item-${productId}"] [data-testid="product-name"]`);
  }

  async verifyFavoriteItemVisible(productName: string) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }

  async verifyFavoriteItemImageVisible(productName: string) {
    await expect(this.page.getByRole('img', { name: productName })).toBeVisible();
  }

  async removeFromFavorites(productId: string) {
    const removeButton = this.page.locator(`[data-testid="favorite-item-${productId}"] button[data-testid="remove-favorite"]`);
    await removeButton.click();
    await this.waitForResponse('/favorites');
  }

  async addToCartFromFavorites(productId: string) {
    const addToCartButton = this.page.locator(`[data-testid="favorite-item-${productId}"] button[data-testid="add-to-cart"]`);
    await addToCartButton.click();
    await this.waitForResponse('/cart');
  }

  async verifyFavoritesCount(expectedCount: number) {
    const items = await this.favoritesItems.count();
    expect(items).toBe(expectedCount);
  }

  async verifyEmptyFavorites() {
    await expect(this.emptyFavoritesMessage).toBeVisible();
  }

  async getFavoriteItemCount(): Promise<number> {
    return await this.favoritesItems.count();
  }

  async verifyMultipleFavoritesVisible(productNames: string[]) {
    for (const productName of productNames) {
      await this.verifyFavoriteItemVisible(productName);
    }
  }
}
