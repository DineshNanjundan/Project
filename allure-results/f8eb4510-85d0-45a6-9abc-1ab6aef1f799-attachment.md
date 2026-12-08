# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: envFile.spec.js >> login test using env variables
- Location: tests\envFile.spec.js:8:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import { test } from "@playwright/test";
  2  | import dotenv from 'dotenv';
  3  | import path from 'path';
  4  | 
  5  | // Fix: Go up one directory (..) to target .env.qa in the project root
  6  | dotenv.config({ path: path.resolve(__dirname, '../.env.qa') });
  7  | 
  8  | test('login test using env variables', async ({ page }) => {
  9  |   // Reads 'https://www.qa-saucedemo.com' correctly now
> 10 |   await page.goto(process.env.BASE_URL); 
     |              ^ Error: page.goto: url: expected string, got undefined
  11 | 
  12 |   await page.getByPlaceholder('Username').fill(process.env.TEST_USER);
  13 |   await page.getByPlaceholder('Password').fill(process.env.TEST_PASSWORD);
  14 |   await page.pause();
  15 | });
```