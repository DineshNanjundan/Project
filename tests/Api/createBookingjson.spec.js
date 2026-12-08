import {test,expect} from "@playwright/test"
import fs from "fs"


test("create new booking with post call",async ({request})=>{

  const file= fs.readFileSync("./testdata/Booking.json")
  const booking = JSON.parse(file)
  const response= await request.post("https://restful-booker.herokuapp.com/booking",{headers:{'Content-Type': 'application/json'},data:booking})
   const responsejson=await response.json()
   console.log(responsejson);
})