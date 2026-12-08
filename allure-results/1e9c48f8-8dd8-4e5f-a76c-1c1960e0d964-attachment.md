# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames\POM.spec.js >> POM login page
- Location: tests\Frames\POM.spec.js:10:5

# Error details

```
ReferenceError: expect is not defined
```

# Test source

```ts
  1  | 
  2  | class Homepage{
  3  |   constructor(page) 
  4  |   {
  5  |    this.page=page;
  6  |    this.update="//button[normalize-space()='Upgrade']"
  7  |    this.menu="//span[@class='oxd-userdropdown-tab']"
  8  |    this.logout="//a[normalize-space()='Logout']"
  9  |  }
  10 | 
  11 |  async verifyUpdate(){
> 12 |   await expect(this.page.locator(this.update).toBevisible())
     |   ^ ReferenceError: expect is not defined
  13 |  }
  14 |  async logoutFromapplication()
  15 |  {
  16 |    await this.page.click(this.menu)
  17 |    await this.page.click(this.logout)
  18 |  }
  19 | 
  20 | 
  21 | }
  22 | module.exports = Homepage;
  23 | 
```