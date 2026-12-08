const {test,expect}=require("@playwright/test")
test("screenshot",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.waitForTimeout(5000)

await page.locator("//div[@class='orangehrm-login-slot-wrapper']").screenshot({path:'tests/screenshot/'+ 'element.png',fullpage:true})
await page.pause()

})