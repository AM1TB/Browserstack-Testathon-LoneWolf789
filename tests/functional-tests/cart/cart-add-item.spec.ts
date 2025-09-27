import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { TestData } from '../../fixtures/testData';
import { TestHelpers } from '../../utils/testHelpers';

test.describe('Add single item to cart', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
    });

    test('should add single item to cart successfully', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Add product to cart', async () => {
            await TestHelpers.addProductToCart(page, '11');
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Verify product is visible in cart', async () => {
            // Wait for cart to update
            await page.waitForSelector('.bag', { timeout: 10000 });
            
            // Verify cart has items
            const cartItems = await page.locator('.bag .bag-item').count();
            expect(cartItems).toBeGreaterThan(0);
        });

        await test.step('Step 4: Verify quantity is 1', async () => {
            // Verify quantity shows as 1
            await expect(page.locator('.bag')).toContainText('Quantity: 1');
        });

        await test.step('Step 5: Verify cart quantity indicator', async () => {
            // Verify cart icon shows correct quantity
            await expect(page.locator('.bag')).toContainText('1');
        });
    });
});