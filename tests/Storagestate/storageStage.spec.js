import { test } from "@playwright/test";

test("loginstorage state", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.locator("//input[@id='login-button']").click();
  
  // Wait for navigation or a post-login element to ensure login completed
  await page.waitForURL("https://www.saucedemo.com/inventory.html");

  // Await saving the storage state
  await page.context().storageState({ path: "test_data/authentication.json" });
});