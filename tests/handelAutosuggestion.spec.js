import {test,expect} from "@playwright/test"
test("keyboard events",async({page})=>{
  await page.goto('https://www.google.com/?zx=1792994856882')
  await page.locator("//textarea[@id='ti6dpd']").type("playwright")
  await page.waitForSelector("li[class='sbct']")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
})