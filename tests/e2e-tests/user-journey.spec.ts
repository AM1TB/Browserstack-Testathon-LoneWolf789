import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TestData, TestConstants } from '../fixtures/testData';
import { TestHelpers } from '../utils/testHelpers';

test.describe('Critical user flows across major browsers', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        checkoutPage = new CheckoutPage(page);
    });

    test('should complete full user journey from login to order completion', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Add product to cart', async () => {
            await TestHelpers.addProductToCart(page, TestData.products.iphone.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Proceed to checkout', async () => {
            await page.getByText('Checkout').click();
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 4: Verify product details on checkout page', async () => {
            await checkoutPage.verifyProductDetails(TestData.products.iphone.name);
        });

        await test.step('Step 5: Verify price accuracy', async () => {
            await expect(page.locator('[id="1"]')).toContainText('$799');
            await expect(page.locator('[data-test="cart"]')).toContainText('$799.00');
        });

        await test.step('Step 6: Fill out shipping address', async () => {
            await TestHelpers.fillShippingForm(page, TestData.addresses.default);
        });

        await test.step('Step 7: Submit order', async () => {
            await checkoutPage.submitOrder();
        });

        await test.step('Step 8: Verify order success', async () => {
            await checkoutPage.verifyOrderSuccess();
            await checkoutPage.verifyOrderNumberGenerated();
        });

        await test.step('Step 9: Download order receipt', async () => {
            const download = await TestHelpers.waitForDownload(page);
            await page.getByText('Download order receipt').click();
            
            // Verify download was successful
            expect(download.suggestedFilename()).toBeTruthy();
        });

        await test.step('Step 10: Continue shopping', async () => {
            await checkoutPage.continueShopping();
        });

        await test.step('Step 11: Verify user is still logged in', async () => {
            await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
        });

        await test.step('Step 12: Logout', async () => {
            await loginPage.logout();
            await loginPage.verifyLogoutSuccess();
        });
    });
});