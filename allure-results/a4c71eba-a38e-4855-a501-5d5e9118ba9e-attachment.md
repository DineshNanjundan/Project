# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: envFile.spec.js >> login test using env variables
- Location: tests\envFile.spec.js:3:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import { test } from "@playwright/test";
  2  | 
  3  | test('login test using env variables', async ({ page }) => {
  4  |   // Reads 'https://www.qa-saucedemo.com' from the .env file
> 5  |   await page.goto(process.env.BASE_URL); 
     |              ^ Error: page.goto: url: expected string, got undefined
  6  | 
  7  |   // Reads credentials securely
  8  |   await page.getByPlaceholder('Username').fill(process.env.TEST_USER);
  9  |   await page.getByPlaceholder('Password').fill(process.env.TEST_PASSWORD);
  10 |   await page.pause();
  11 | });
```