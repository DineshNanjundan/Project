import { test, expect } from '@playwright/test';

// Automatically log in by loading the saved storage state
test.use({ storageState: 'test_data/authentication.json' });

test('skip login and go straight to inventory', async ({ page }) => {
  // Navigate directly to the inventory page—no login steps needed!
  await page.goto('https://www.saucedemo.com/inventory.html');
  
  // Verify that you successfully bypassed the login page
  await expect(page.locator("//div[normalize-space()='Sauce Labs Backpack']")).toHaveText("Sauce Labs Backpack")
});