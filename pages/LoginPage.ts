import { Locator, Page, expect } from '@playwright/test';
import { env } from '../config/env';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly welcomeBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-btn');
    this.errorMessage = page.locator('#error-msg');
    this.welcomeBanner = page.locator('#welcome');
  }

  async open(): Promise<void> {
    await this.page.goto(`${env.baseUrl}/login`);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectWelcomeMessage(expectedText: string): Promise<void> {
    await expect(this.welcomeBanner).toHaveText(expectedText);
  }

  async expectErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toHaveText(expectedText);
  }
}
