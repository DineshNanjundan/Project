# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames\POM.spec.js >> POM login page
- Location: tests\Frames\POM.spec.js:10:5

# Error details

```
TypeError: this.page.locator(...).toBevisible is not a function
```

# Test source

```ts
  1  | 
  2  | import {expect} from "@playwright/test"
  3  | 
  4  | class Homepage{
  5  |   constructor(page) 
  6  |   {
  7  |    this.page=page;
  8  |    this.update="//button[normalize-space()='Upgrade']"
  9  |    this.menu="//span[@class='oxd-userdropdown-tab']"
  10 |    this.logout="//a[normalize-space()='Logout']"
  11 |  }
  12 | 
  13 |  async verifyUpdate(){
> 14 |   await expect(this.page.locator(this.update).toBevisible())
     |                                               ^ TypeError: this.page.locator(...).toBevisible is not a function
  15 |  }
  16 |  async logoutFromapplication()
  17 |  {
  18 |    await this.page.click(this.menu)
  19 |    await this.page.click(this.logout)
  20 |  }
  21 | 
  22 | 
  23 | }
  24 | module.exports = Homepage;
  25 | 
```