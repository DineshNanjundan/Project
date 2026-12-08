import {test,expect} from '@playwright/test';
test('I-Frame',async({page})=>{
await page.goto('https://docs.oracle.com/javase/8/docs/api/');
const iFrame = await page.frameLocator('[name="packageListFrame"]')
await page.waitForTimeout(2000)
await iFrame.locator("a[href='java/applet/package-frame.html']").click()
await page.pause();
})