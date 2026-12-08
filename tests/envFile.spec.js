import { test } from "@playwright/test";

test('login test using env variables', async ({ page }) => {
  // Fix 1: Pass process.env.BASE_URL directly (or use matching backticks)
  await page.goto(process.env.BASE_URL); 
  
  // Fix 2: Removed the incomplete line (process.env.) since getByPlaceholder handles it below

  await page.getByPlaceholder('Username').fill(process.env.TEST_USER);
  await page.getByPlaceholder('Password').fill(process.env.TEST_PASSWORD);
  await page.pause();
});