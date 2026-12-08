import { expect } from "@playwright/test";

class Homepage{
  constructor(page) 
  {
   this.page=page;
   this.update="//button[normalize-space()='Upgrade']"
   this.menu="//span[@class='oxd-userdropdown-tab']"
   this.logout="//a[normalize-space()='Logout']"
   this.signin="//h5[normalize-space()='Login']"
 }

 async verifyUpdate(){
  await expect(this.page.locator(this.update)).toBeVisible();
 }
 async logoutFromapplication()
 {
   await this.page.click(this.menu)
   await this.page.click(this.logout)
 }
 async checkLogin()
 {
  await expect(this.page.locator(this.signin)).toBeVisible();
 }


}
module.exports = Homepage;
