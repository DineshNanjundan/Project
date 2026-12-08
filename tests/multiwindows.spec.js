import { test, expect } from '@playwright/test';

test('working with multiple page', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://freelance-learn-automation.vercel.app/login');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    // Target a specific child element or anchor tag that opens the new window
    page.locator("//a[contains(@href, 'facebook')]").first().click(), 
  ]);

  await newPage.waitForTimeout(2000);
  await newPage.locator('[name="email"]').first().fill("dinesh123@giant.com");
  await page.pause()
});