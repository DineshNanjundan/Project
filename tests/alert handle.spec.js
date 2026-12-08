//alert
//confirm
//prompt

import {test,expect} from '@playwright/test';

// test.skip('alert handle',async({page})=>{
// await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

// //alert handle
// page.on('dialog',async d1=>{
//   await page.waitForTimeout(2000);
//   await d1.accept();
//  })
//  await page.locator("button[onclick='jsAlert()']").click()
//  await page.pause();

// })

test('alert handle confirm',async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  
  
  page.on('dialog',async (dialogbox)=>{
    await page.waitForTimeout(2000);
    expect(dialogbox.type()).toContain("confirm")
    expect(dialogbox.message()).toContain("I am a JS Confirm")
    await dialogbox.accept();
   })
   await page.locator("button[onclick='jsConfirm()']").click()
   await page.pause();

  })