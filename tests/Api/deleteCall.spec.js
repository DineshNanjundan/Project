import {test,expect} from "@playwright/test"

test("Delete Example",async({request})=>{

  
    const authdata={
    "username" : "admin",
    "password" : "password123"
  }
  const response=await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authdata})
const jsonresponse= await response.json();
const authtoken=jsonresponse.token
console.log("Ticker is"+authtoken)

const newBookingdata={
  "firstname" : "Dinesh",
    "lastname" : "N",
    "totalprice" : 500,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "lunch"
}
const newbookingresponse= await request.post("https://restful-booker.herokuapp.com/booking ",{header:{"Content-Type":"application/json"},data:newBookingdata})
const newbookingresponsejson=  await newbookingresponse.json()
const bookingID=newbookingresponsejson.bookingid
// console.log(newbookingresponsejson)
console.log(bookingID);

// const updatedBookingdata={
//   "firstname" : "Dinesh",
//     "lastname" : "N",
//     "totalprice" : 400,
//     "depositpaid" : false,
//     "bookingdates" : {
//         "checkin" : "2018-01-01",
//         "checkout" : "2019-01-01"
//     },
//     "additionalneeds" : "Dinner"
// }

// const updatedresponse=await request.put("https://restful-booker.herokuapp.com/booking/"+bookingID,{headers:{"Content-Type":"application/json","Accept":"application/json","Cookie":"token="+authtoken},data:updatedBookingdata})

// const updatedResponseJson= await updatedresponse.json()
// console.log(updatedResponseJson)


const deleteresponse= await request.delete("https://restful-booker.herokuapp.com/booking/"+bookingID,{headers:{'Content-Type': 'application/json','Cookie': 'token='+authtoken}})
console.log(deleteresponse.status());

await expect(deleteresponse.status()).toBe(201);

console.log(deleteresponse.statusText())

await expect(deleteresponse.statusText()).toBe("Created")

const getresponse= await request.get(" https://restful-booker.herokuapp.com/booking/"+bookingID)
console.log(getresponse.status());
await expect(getresponse.status()).toBe(404)
console.log(getresponse.statusText());
await expect(getresponse.statusText()).toBe("Not Found");
})