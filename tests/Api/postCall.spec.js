import {test,expect} from "@playwright/test"
// test("pst call example with token ",async({request})=>{

//   const authdata={
//     "username" : "admin",
//     "password" : "password123"
//   }
//   const response= await request.post("https://restful-booker.herokuapp.com/auth",{header:{"Content-Type":"application/json"},data:authdata})
// console.log(response.status())
// const responseData= await response.json()
// await expect(responseData.token).not.toBeNull();

// })

test("pst call example with booking ID ",async({request})=>{

  const bookingData={
    "firstname" : "Dinesh",
    "lastname" : "N",
    "totalprice" : 1000,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Lunch"
}
  const response= await request.post("https://restful-booker.herokuapp.com/booking",{header:{"Content-Type":"application/json"},data:bookingData})
console.log(response.status())
const responseData= await response.json()
console.log(responseData)
console.log(responseData.bookingid)
await expect(responseData.bookingid).not.toBeNull();
})