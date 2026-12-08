import { test as setup, expect } from '@playwright/test';

const authFile = 'test_data/authentication.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.locator("//input[@id='login-button']").click();

  await page.waitForURL('https://www.saucedemo.com/inventory.html');

  // Save authentication state
  await page.context().storageState({ path: authFile });
});