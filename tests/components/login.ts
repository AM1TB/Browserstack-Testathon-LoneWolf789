import { expect, Page } from "@playwright/test";

/**
 * Legacy login function for backward compatibility
 * @deprecated Use LoginPage class instead
 */
export async function loginWithStandardUser(page: Page) {
  await page.getByRole('link', { name: 'Sign In' }).click();
  await page.locator('#username svg').click();
  await page.getByText('demouser', { exact: true }).click();
  await page.locator('#password svg').click();
  await page.getByText('testingisfun99', { exact: true }).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.locator('#logout')).toContainText('Logout');
}

// Legacy export for backward compatibility
export const Login_TC = loginWithStandardUser;
