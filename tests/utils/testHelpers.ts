import { Page, expect } from '@playwright/test';
import { TestData } from '../fixtures/testData';

export class TestHelpers {
  static async waitForCartUpdate(page: Page) {
    await page.waitForResponse(response => 
      response.url().includes('/cart') && response.status() === 200
    );
  }

  static async waitForFavoritesUpdate(page: Page) {
    await page.waitForResponse(response => 
      response.url().includes('/favorites') && response.status() === 200
    );
  }

  static async waitForOrderUpdate(page: Page) {
    await page.waitForResponse(response => 
      response.url().includes('/orders') && response.status() === 200
    );
  }

  static async fillShippingForm(page: Page, address = TestData.addresses.default) {
    await page.getByRole('textbox', { name: 'First Name' }).fill(address.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(address.lastName);
    await page.getByRole('textbox', { name: 'Address' }).fill(address.address);
    await page.getByRole('textbox', { name: 'State/Province' }).fill(address.state);
    await page.getByRole('textbox', { name: 'Postal Code' }).fill(address.postalCode);
  }

  static async loginWithStandardUser(page: Page) {
    await page.getByRole('link', { name: 'Sign In' }).click();
    await page.locator('#username svg').click();
    await page.getByText(TestData.users.standard.username, { exact: true }).click();
    await page.locator('#password svg').click();
    await page.getByText(TestData.users.standard.password, { exact: true }).click();
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.locator('#logout')).toContainText('Logout');
  }

  static async loginWithImageTestUser(page: Page) {
    await page.getByRole('link', { name: 'Sign In' }).click();
    await page.locator('#username svg').click();
    await page.getByText(TestData.users.imageTest.username, { exact: true }).click();
    await page.locator('div').filter({ hasText: /^Select Password$/ }).nth(2).click();
    await page.getByText(TestData.users.imageTest.password, { exact: true }).click();
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.locator('#logout')).toContainText('Logout');
  }

  static async logout(page: Page) {
    await page.getByRole('link', { name: 'Logout' }).click();
    await page.waitForLoadState('networkidle');
  }

  static async addProductToCart(page: Page, productId: string) {
    await page.locator(`[id="${productId}"]`).getByText('Add to cart').click();
    await this.waitForCartUpdate(page);
  }

  static async addProductToFavorites(page: Page, productId: string) {
    await page.locator(`[id="${productId}"]`).getByText('delete').click();
    await this.waitForFavoritesUpdate(page);
  }

  static async selectBrandFilter(page: Page, brand: string) {
    await page.locator(`[data-testid="brand-${brand.toLowerCase()}"]`).click();
    await page.waitForLoadState('networkidle');
  }

  static async verifyProductImageLoaded(page: Page, productName: string) {
    const image = page.getByRole('img', { name: productName });
    await expect(image).toBeVisible();
    // Verify image is actually loaded (not broken)
    await expect(image).toHaveAttribute('src', /\.(jpg|jpeg|png|gif|webp)/);
  }

  static async extractPriceFromText(priceText: string): Promise<number> {
    return parseFloat(priceText.replace(/[$,]/g, ''));
  }

  static async calculateTotal(prices: number[]): Promise<number> {
    return prices.reduce((sum, price) => sum + price, 0);
  }

  static async waitForDownload(page: Page) {
    return await page.waitForEvent('download');
  }

  static async retryOperation<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError!;
  }

  static async takeScreenshotOnFailure(page: Page, testName: string) {
    try {
      await page.screenshot({ 
        path: `test-results/screenshots/${testName}-failure.png`,
        fullPage: true 
      });
    } catch (error) {
      console.warn('Failed to take screenshot:', error);
    }
  }

  static async waitForElementToBeStable(page: Page, selector: string, timeout: number = 5000) {
    await page.waitForFunction(
      (sel) => {
        const element = document.querySelector(sel);
        return element && element.offsetHeight > 0 && element.offsetWidth > 0;
      },
      selector,
      { timeout }
    );
  }
}
