import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { TestData } from '../../fixtures/testData';
import { TestHelpers } from '../../utils/testHelpers';

test.describe('Verify User is able to download order receipt', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        checkoutPage = new CheckoutPage(page);
    });

    test('should successfully download order receipt', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Add product to cart', async () => {
            await TestHelpers.addProductToCart(page, TestData.products.iphoneMini.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Proceed to checkout', async () => {
            await page.getByText('Checkout').click();
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 4: Fill out shipping address', async () => {
            await TestHelpers.fillShippingForm(page, TestData.addresses.default);
        });

        await test.step('Step 5: Submit order', async () => {
            await checkoutPage.submitOrder();
            await checkoutPage.verifyOrderSuccess();
        });

        await test.step('Step 6: Download order receipt', async () => {
            // Wait for the download button to be available
            await page.waitForSelector('text=Download order receipt', { timeout: 10000 });
            
            // Set up download promise before clicking
            const downloadPromise = page.waitForEvent('download');
            await page.getByText('Download order receipt').click();
            
            // Wait for download to complete
            const download = await downloadPromise;
            
            // Verify download was successful
            expect(download.suggestedFilename()).toBeTruthy();
            expect(download.suggestedFilename()).toMatch(/\.pdf$|\.txt$|receipt/i);
        });

        await test.step('Step 7: Verify order number is displayed', async () => {
            await expect(page.locator('ol')).toContainText('Your order number is');
        });
    });
});
