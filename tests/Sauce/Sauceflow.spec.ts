import {expect,test} from "@playwright/test"
import { log } from "console"
import data from "../../testdata/data.json"
import Sauce from "../../pages/saucedemo"

test("test1",async({page})=>{
let sauce=new Sauce(page);    
let url=page.url()
expect(url).toBe(data.assertion)
await sauce.addtocart()
await sauce.cart()
await sauce.checkout()
await sauce.checkoutpage(data.firstname,data.lastname,data.postalCode)
let total=await sauce.Total.innerText()
console.log(total);
await sauce.summary()
let msg=await sauce.ThankYouMessage.innerText()
expect(msg).toBe(data.message)
})

test("test2",async({page})=>{
 let sauce=new Sauce(page);    
let url=page.url()
expect(url).toBe(data.assertion)
await sauce.sort(data.sorting)
await sauce.addtocart()
await sauce.cart()
await sauce.checkout()
await sauce.checkoutpage(data.firstname,data.lastname,data.postalCode)
let total=await sauce.Total.innerText()
console.log(total);
await sauce.summary()
let msg=await sauce.ThankYouMessage.innerText()
expect(msg).toBe(data.message)
})

test.beforeAll(async()=>{
    console.log("database connectivity--Beforeall");
    
    })


test.beforeEach(async({page})=>{
    let sauce=new Sauce(page);
    await sauce.launchUrl(data.url)
    await sauce.login(data.username,data.password)
    await page.waitForTimeout(4000)
    
})

test.afterEach(async({page})=>{
    let sauce=new Sauce(page);
     await sauce.Loggingout()
})


    test.afterAll(async()=>{
    console.log("closing database connectivity--Afterall");
    
    })




