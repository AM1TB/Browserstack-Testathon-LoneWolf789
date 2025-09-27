import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { TestData, TestConstants } from '../../fixtures/testData';
import { TestHelpers } from '../../utils/testHelpers';

test.describe('Cart price calculation accuracy', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
    });

    test('should calculate cart total accurately for multiple items', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Add first product to cart', async () => {
            await TestHelpers.addProductToCart(page, TestData.products.iphone11Pro.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Add second product to cart', async () => {
            await TestHelpers.addProductToCart(page, TestData.products.iphone11.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 4: Verify cart total calculation', async () => {
            // Wait for cart to update
            await page.waitForSelector('[data-testid="cart-total"], .bag', { timeout: 10000 });
            
            // Get individual product prices from the cart
            const cartItems = await page.locator('.bag .bag-item').all();
            expect(cartItems.length).toBeGreaterThanOrEqual(2);
            
            // Extract prices from cart items
            const prices: number[] = [];
            for (const item of cartItems) {
                const priceText = await item.locator('.bag-item-price').textContent();
                if (priceText) {
                    const price = TestHelpers.extractPriceFromText(priceText);
                    prices.push(price);
                }
            }
            
            // Get cart total
            const cartTotalText = await page.locator('.bag .bag-summary .bag-summary-line:last-child').textContent();
            const cartTotal = TestHelpers.extractPriceFromText(cartTotalText || '');
            
            // Calculate expected total
            const expectedTotal = TestHelpers.calculateTotal(prices);
            
            // Verify calculation
            expect(cartTotal).toBe(expectedTotal);
            expect(cartTotal).toBe(TestConstants.expectedCartTotal.combinedTotal);
        });
    });
});
