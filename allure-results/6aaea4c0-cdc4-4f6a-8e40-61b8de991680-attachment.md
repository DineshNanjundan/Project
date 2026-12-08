# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authFile.spec.js >> skip login and go straight to inventory
- Location: tests\authFile.spec.js:6:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('//div[normalize-space()=\'Sauce Labs Backpack\']')
Expected: "Sauce Labs Backpack"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('//div[normalize-space()=\'Sauce Labs Backpack\']')

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username"
    - textbox "Password"
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: You can only access '/inventory.html' when you are logged in."
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | // Automatically log in by loading the saved storage state
  4  | // test.use({ storageState: 'test_data/authentication.json' });
  5  | 
  6  | test('skip login and go straight to inventory', async ({ page }) => {
  7  |   // Navigate directly to the inventory page—no login steps needed!
  8  |   await page.goto('https://www.saucedemo.com/inventory.html');
  9  |   
  10 |   // Verify that you successfully bypassed the login page
> 11 |   await expect(page.locator("//div[normalize-space()='Sauce Labs Backpack']")).toHaveText("Sauce Labs Backpack")
     |                                                                                ^ Error: expect(locator).toHaveText(expected) failed
  12 | });
```