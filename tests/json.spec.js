//Json file 
// import { test, expect } from '@playwright/test';
// import testdata from "../testdata.json"
// test('json file', async ({page}) => {
// await page.goto('https://freelance-learn-automation.vercel.app/login');
// await page.locator("//input[@id='email1']").fill(testdata.username)
// await page.locator("//input[@id='password1']").fill(testdata.password)
// await page.locator("button[type='submit']").press("Enter")
// await page.pause()


// })

//data driven file 

import { test, expect } from '@playwright/test';
import testdata from "../testdata.json";

test.describe('data driven login test', () => {
  
  // Loop through each item in the JSON array
  for (const data of testdata) {
    
    test(`login test for user ID: ${data.id}`, async ({ page }) => {
      await page.goto('https://freelance-learn-automation.vercel.app/login');
      
      // Fill in username and password from the current loop iteration
      await page.locator("//input[@id='email1']").fill(data.username);
      await page.locator('[name="password1"]').fill(data.password);
      
      // Submit the form
      await page.locator("button[type='submit']").click();
      
      // Add your assertion here depending on whether the login should pass or fail
      // For example:
      // await expect(page.locator('#logout-btn')).toBeVisible();
      
      await page.pause();
    });
    
  }

});