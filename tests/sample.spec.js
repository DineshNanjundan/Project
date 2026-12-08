import {test}from "@playwright/test"
test("Amazon website",async({page})=>{
  await page.goto("https://www.amazon.in/")
  await page.pause();
})