import {test,expect} from "@playwright/test"
test("My first Test",async ({page})=>{
  expect(12).toBe(12)
})
test.skip("My second test", async ({page})=>{
  expect(10).toBe(11)
})
test.skip("My third test", async ({page})=>{
  expect(13).toBe(15)
})