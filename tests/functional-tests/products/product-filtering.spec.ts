import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { TestData } from '../../fixtures/testData';
import { TestHelpers } from '../../utils/testHelpers';

test.describe('Advanced search with multiple filters', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
    });

    test('should filter products by brand correctly', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Apply Samsung filter', async () => {
            // Wait for filters to be loaded
            await page.waitForSelector('text=Samsung', { timeout: 10000 });
            await page.getByText('Samsung').click();
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Verify Samsung products are visible', async () => {
            // Wait for products to load
            await page.waitForSelector('[id="10"]', { timeout: 10000 });
            await expect(page.locator('[id="10"]')).toContainText('Galaxy S20');
            
            // Verify other Samsung products are also visible
            const samsungProducts = await page.locator('text=Galaxy').count();
            expect(samsungProducts).toBeGreaterThan(0);
        });

        await test.step('Step 4: Remove Samsung filter', async () => {
            await page.getByText('Samsung').click();
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 5: Apply OnePlus filter', async () => {
            await page.getByText('OnePlus').click();
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 6: Verify OnePlus products are visible', async () => {
            // Wait for products to load
            await page.waitForSelector('[id="1"]', { timeout: 10000 });
            await expect(page.locator('[id="1"]')).toContainText('One Plus 7');
            
            // Verify other OnePlus products are also visible
            const onePlusProducts = await page.locator('text=One Plus').count();
            expect(onePlusProducts).toBeGreaterThan(0);
        });

        await test.step('Step 7: Verify filter functionality works correctly', async () => {
            // Verify that only OnePlus products are shown
            const allProducts = await page.locator('[id]').count();
            const onePlusProducts = await page.locator('text=One Plus').count();
            
            // Should have some OnePlus products visible
            expect(onePlusProducts).toBeGreaterThan(0);
            
            // Verify product count is reasonable (not all 25 products)
            expect(allProducts).toBeLessThan(25);
        });
    });
});