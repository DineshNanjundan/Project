# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Api\ApiTest.spec.js >> Test Get API
- Location: tests\Api\ApiTest.spec.js:2:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Matcher error: received value must not be null nor undefined

Received has value: undefined
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test"
  2  | test ("Test Get API",async({request})=>{
  3  |   const resp=await request.get("https://jsonplaceholder.typicode.com/users")
  4  |   const respboday=await resp.body()
  5  |   // console.log(respboday)
  6  | 
  7  |   //get the response as json body
  8  |   const respjson = await resp.json()
  9  |   //console.log(respjson)
  10 | 
  11 |   const respheader= await resp.headers()
  12 |   //console.log(respheader)
  13 | 
  14 | 
  15 |   const respheaderarray= await resp.headersArray()
  16 |   // console.log(respheaderarray)
  17 | 
  18 |   const respstatus= await resp.status()
  19 |   // console.log(respstatus)
  20 | 
  21 |   const respstatustext=await resp.statusText()
  22 |   console.log(respstatustext)
  23 | 
  24 |   await expect(respstatus).toBe(200)
  25 |   await expect(respstatustext).toBe("OK")
  26 |   await expect(resp.ok()).toBeTruthy()
  27 |   await expect(respjson[4]).toHaveProperty("id",5)
> 28 |   await expect(respjson.body).toContain("street")
     |                               ^ Error: expect(received).toContain(expected) // indexOf
  29 | })
```