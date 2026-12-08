import {test,expect} from "@playwright/test"
test("mouse hover",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
  // await page.getByRole("button{Name:Mouse Hover}").click()
  await page.locator("#mousehover").hover()
  await page.locator("//a[normalize-space()='Top']").click()
  await expect(page).toHaveURL("https://rahulshettyacademy.com/AutomationPractice/#top")
  await page.pause()
})