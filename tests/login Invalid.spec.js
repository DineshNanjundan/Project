// const {test,expect}=require("@playwright/test")
// test("invaild msg validation",async({page})=>{
//   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
//   await page.getByPlaceholder("Username").fill("Admin")
//   await page.getByPlaceholder("password").fill("adminasdgg")
//   await page.locator("//button[normalize-space()='Login']").click()
//   await expect(page.locator(".oxd-text.oxd-text--p.oxd-alert-content-text")).toHaveText()
//   await page.pause()
// })

const { test, expect } = require("@playwright/test");

test("invaild msg validation", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  
  console.log(await page.viewportSize().width)
  console.log(await page.viewportSize().height)
  
  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("adminasdgg"); // Fixed case: "Password"
  await page.locator("//button[normalize-space()='Login']").click();

  // Define the error message locator
  const errorElement = page.locator(".oxd-text.oxd-text--p.oxd-alert-content-text");

  // Wait for the error message to appear
  await errorElement.waitFor();

  // 1. Capture and print the error message in your terminal output
  const errorMessage = await errorElement.textContent();
  console.log("--> Website Error Message Output:", errorMessage?.trim());

  // 2. Assert the error message using toHaveText
  await expect(errorElement).toHaveText("Invalid credentials");

  await page.pause();
});