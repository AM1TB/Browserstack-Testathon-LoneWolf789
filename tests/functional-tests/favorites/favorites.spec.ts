import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { FavoritesPage } from '../../pages/FavoritesPage';
import { TestData } from '../../fixtures/testData';
import { TestHelpers } from '../../utils/testHelpers';

test.describe('Add multiple items to favorites', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let favoritesPage: FavoritesPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        favoritesPage = new FavoritesPage(page);
    });

    test('should add multiple items to favorites successfully', async ({ page }) => {
        await test.step('Step 1: Navigate to website and login', async () => {
            await page.goto('/');
            await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
            await loginPage.verifyLoginSuccess();
        });

        await test.step('Step 2: Add first product to favorites', async () => {
            await TestHelpers.addProductToFavorites(page, TestData.products.onePlus7.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 3: Apply Google filter', async () => {
            await TestHelpers.selectBrandFilter(page, TestData.brands.google);
        });

        await test.step('Step 4: Add Google products to favorites', async () => {
            await TestHelpers.addProductToFavorites(page, TestData.products.pixel3.id);
            await TestHelpers.addProductToFavorites(page, TestData.products.pixel2.id);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 5: Navigate to favorites page', async () => {
            await favoritesPage.navigateToFavorites();
        });

        await test.step('Step 6: Verify favorites are visible', async () => {
            await favoritesPage.verifyFavoriteItemImageVisible(TestData.products.pixel3.name);
            await favoritesPage.verifyFavoriteItemImageVisible(TestData.products.pixel2.name);
            
            // Verify favorites count
            const favoritesCount = await favoritesPage.getFavoriteItemCount();
            expect(favoritesCount).toBeGreaterThanOrEqual(2);
        });

        await test.step('Step 7: Logout', async () => {
            await loginPage.logout();
            await loginPage.verifyLogoutSuccess();
        });
    });
});
