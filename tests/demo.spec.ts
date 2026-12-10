import {expect,test} from "@playwright/test"
import LoginPage from "D:/Playwright/PwPractice/pages/loginPage"
import DashboardPage from "D:/Playwright/PwPractice/pages/dashboardPage"
import data from "D:/Playwright/PwPractice/testdata/data.json"
import dotenv from "dotenv"
import { log } from "console"
dotenv.config({override:true})


test.beforeEach(async({page})=>{
    test.setTimeout(60000);
    let lp=new LoginPage(page);
    await lp.orangeLogin(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
   await page.waitForTimeout(2000)
   
})


test("testt",async({page})=>
{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/leave/leaveTypeList")
await page.waitForTimeout(2000)
let name="Tested Workshop 71144545"
let leavedelete= page.locator(`(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${name}'])/../..//i[@class='oxd-icon bi-trash']`) 
await leavedelete.click()
await page.locator("//button[text()=' Yes, Delete ']").click()
})