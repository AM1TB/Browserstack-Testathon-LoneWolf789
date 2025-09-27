import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { TestData } from '../fixtures/testData';
import { TestHelpers } from '../utils/testHelpers';

test.describe('Verify if image is populated in product homepage', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
    });

    test('should load product images correctly', async ({ page }) => {
        await test.step('Step 1: Navigate to website', async () => {
            await page.goto('/');
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 2: Login with image test user', async () => {
            await TestHelpers.loginWithImageTestUser(page);
        });

        await test.step('Step 3: Verify product image is visible and loaded', async () => {
            await TestHelpers.verifyProductImageLoaded(page, TestData.products.iphone.name);
        });

        await test.step('Step 4: Verify image attributes', async () => {
            const image = page.getByRole('img', { name: TestData.products.iphone.name, exact: true });
            await expect(image).toBeVisible();
            
            // Verify image has proper src attribute
            const src = await image.getAttribute('src');
            expect(src).toBeTruthy();
            expect(src).toMatch(/\.(jpg|jpeg|png|gif|webp)/);
        });

        await test.step('Step 5: Logout', async () => {
            await loginPage.logout();
            await loginPage.verifyLogoutSuccess();
        });
    });
});
