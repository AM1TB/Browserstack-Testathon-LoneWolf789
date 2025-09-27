import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectors
  private readonly signInLink = this.page.getByRole('link', { name: 'Sign In' });
  private readonly usernameDropdown = this.page.locator('#username svg');
  private readonly passwordDropdown = this.page.locator('#password svg');
  private readonly loginButton = this.page.getByRole('button', { name: 'Log In' });
  private readonly logoutLink = this.page.getByRole('link', { name: 'Logout' });
  private readonly usernameDisplay = this.page.locator('#logout');

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin() {
    await this.signInLink.click();
    await this.waitForPageLoad();
  }

  async selectUsername(username: string) {
    await this.usernameDropdown.click();
    await this.page.getByText(username, { exact: true }).click();
  }

  async selectPassword(password: string) {
    await this.passwordDropdown.click();
    await this.page.getByText(password, { exact: true }).click();
  }

  async clickLoginButton() {
    await this.loginButton.click();
    await this.waitForPageLoad();
  }

  async login(username: string, password: string) {
    await this.navigateToLogin();
    await this.selectUsername(username);
    await this.selectPassword(password);
    await this.clickLoginButton();
  }

  async verifyLoginSuccess() {
    await expect(this.logoutLink).toBeVisible();
    await expect(this.usernameDisplay).toContainText('Logout');
  }

  async verifyUsernameDisplayed(username: string) {
    await expect(this.page.getByText(username)).toBeVisible();
  }

  async logout() {
    await this.logoutLink.click();
    await this.waitForPageLoad();
  }

  async verifyLogoutSuccess() {
    await expect(this.signInLink).toBeVisible();
  }
}
