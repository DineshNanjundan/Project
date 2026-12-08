import { test, expect } from '@playwright/test';

test('waitForLoadState', async ({page}) => {
await page.goto('https://freelance-learn-automation.vercel.app/login');

await page.getByText("New user? Signup").click();

await page.waitForLoadState("networkidle")
const count=await page.locator('[type="checkbox"]').count()
await expect(count).toBe(6);
await page.pause()


})