# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Api\monithorAPI.spec.js >> check API Health
- Location: tests\Api\monithorAPI.spec.js:2:5

# Error details

```
ReferenceError: log is not defined
```

# Test source

```ts
  1 | import{test,expect}from "@playwright/test"
  2 | test("check API Health",async({request})=>{
  3 |   const response= await request.get("https://restful-booker.herokuapp.com/ping")
  4 |   const status= response.status()
> 5 |   console,log(`response code from API is ${status}`);
    |           ^ ReferenceError: log is not defined
  6 | })
```