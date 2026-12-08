import {test,expect} from "@playwright/test"
test('upload file',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/upload")
  await page.locator('#file-upload').setInputFiles("C:/Users/admin/Downloads/Gemini_Generated_Image_93uop693uop693uo.png")
  await page.locator("#file-submit").click()
  await expect( page.locator("//h3[normalize-space()='File Uploaded!']")).toHaveText("File Uploaded!")
  await page.pause()
})