import { test } from '@playwright/test';
import { env } from '../config/env';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  test('signs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(env.username, env.password);
    await loginPage.expectWelcomeMessage(`Welcome, ${env.username}`);
  });

  test('shows error on wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(env.username, 'WrongPassword');
    await loginPage.expectErrorMessage('Invalid username or password');
  });
});
