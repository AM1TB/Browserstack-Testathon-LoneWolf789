import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TestData } from '../../fixtures/testData';

test.describe('Successful login with valid login credentials', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
    });

    test('should successfully login with valid credentials', async ({ page }) => {
        await test.step('Step 1: Navigate to website', async () => {
            await page.goto('/');
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 2: Click on Sign In', async () => {
            await loginPage.navigateToLogin();
        });

        await test.step('Step 3: Enter valid login credentials', async () => {
            await loginPage.selectUsername(TestData.users.standard.username);
            await loginPage.selectPassword(TestData.users.standard.password);
        });

        await test.step('Step 4: Click on login button', async () => {
            await loginPage.clickLoginButton();
        });

        await test.step('Step 5: Verify successful login', async () => {
            await loginPage.verifyLoginSuccess();
            await loginPage.verifyUsernameDisplayed(TestData.users.standard.displayName || TestData.users.standard.username);
        });

        await test.step('Step 6: Verify logout functionality', async () => {
            await loginPage.logout();
            await loginPage.verifyLogoutSuccess();
        });
    });
});
