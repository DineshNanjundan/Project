import{test,expect}from "@playwright/test"
import { error, time } from "console";
//by default timeout is 30 second

test("check API Health",async({request})=>{

  test.setTimeout(0);
  while (true) //-> using while loop
  {
    const start= Date.now();
    
  const response= await request.get("https://restful-booker.herokuapp.com/ping")
  const end= Date.now();
  const duration=end-start

  

  if(duration>2000)
  {
    throw new error(`API response is slow ${duration}`)
  }
  else
  {
    console.log(`Total duration of the response is ${duration}`)
  }
  const status= response.status()
  console.log(`response code from API is ${status}`);
  await expect(status).toBe(201);

  }
})