//page object module-POM
//multiple pages will be availabe(Login,registraion,dashboard,payment)
//need to create class and login page-will be having locator's and menthods
// why do we need it? becasue of reusability and maintanen

import { test, expect } from "@playwright/test";
import LoginPage from "../Frames/loginpage"; // Matches the export
import Homepage from "../Frames/Homepage";

test("POM login page", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  await page.waitForLoadState("networkidle");
  
  const loginPage = new LoginPage(page);
  await loginPage.loginToApplication(); // Make sure to use 'await' here too!

  const logoutpage= await new Homepage(page);
  await logoutpage.verifyUpdate()
  await logoutpage.logoutFromapplication()
  await logoutpage.checkLogin();
  await page.pause()
});