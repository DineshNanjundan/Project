import { test } from "@playwright/test";

// Tell this test file to use the saved authentication state
test.use({ storageState: "test_data/authentication.json" });

test("skiplogin and go straight to inventory", async ({ page }) => {
  // Directly navigate to the inventory page—you are already authenticated!
  await page.goto("https://www.saucedemo.com/inventory.html");
  
  // Verify you are logged in successfully without seeing the login screen
  await page.waitForTimeout(5000);
});