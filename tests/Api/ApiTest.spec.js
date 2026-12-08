import {test,expect} from "@playwright/test"
test ("Test Get API",async({request})=>{
  const resp=await request.get("https://jsonplaceholder.typicode.com/users")
  const respboday=await resp.body()
  // console.log(respboday)

  //get the response as json body
  const respjson = await resp.json()
  //console.log(respjson)

  const respheader= await resp.headers()
  //console.log(respheader)


  const respheaderarray= await resp.headersArray()
  // console.log(respheaderarray)

  const respstatus= await resp.status()
  // console.log(respstatus)

  const respstatustext=await resp.statusText()
  console.log(respstatustext)

  await expect(respstatus).toBe(200)
  await expect(respstatustext).toBe("OK")
  await expect(resp.ok()).toBeTruthy()
  await expect(respjson[4]).toHaveProperty("id",5)
  await expect(respjson[4].address).toHaveProperty("street")
})