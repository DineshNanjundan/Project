import {test,expect} from "@playwright/test"
test("dropdown",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
  // await page.locator("//select[@id='dropdown-class-example']").click()
  // await page.waitForTimeout(1000)
  // await page.locator("#dropdown-class-example").selectOption({label:"option1"})
  // await page.locator("//select[@id='dropdown-class-example']").selectOption({value:"option2"})
  await page.locator("#dropdown-class-example").selectOption({index:2})
  const value=await page.locator("#dropdown-class-example").textContent()
  console.log("All dropdown valuse"+value)
  await expect(value.includes("Option2")).toBeTruthy()
  await page.pause()
})