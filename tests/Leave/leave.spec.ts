import{expect,test} from "@playwright/test"
import data from "D:/Playwright/PwPractice/testdata/data.json"
import LoginPage from "D:/Playwright/PwPractice/pages/loginPage"
import DashboardPage from "D:/Playwright/PwPractice/pages/dashboardPage"
import PIMPage from "D:/Playwright/PwPractice/pages/pimPage"
import LeavePage from "../../pages/leavetype"
import dotenv from "dotenv"
import { log } from "console"
dotenv.config({override:true})


test.beforeAll(async()=>{
    console.log("database connectivity--Beforeall");   
    })

test.beforeEach(async({page})=>{
    test.setTimeout(60000);
    let lp=new LoginPage(page);
    await lp.orangeLogin(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
    await page.waitForTimeout(6000)
    let durl=page.url()
    await expect(durl).toContain(data.dashboardURL)
})

test.afterEach(async({page})=>{
    let dp=new DashboardPage(page);
     await dp.logout()
})


test.afterAll(async()=>{
console.log("closing database connectivity--Afterall");
})



test("test1-Leave",async({page})=>{
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1920, height: 1080 });
let dp=new DashboardPage(page);    
let lp=new LeavePage(page);   
await dp.leave();
await page.waitForTimeout(6000);
await lp.NavLeave();
await lp.AddLeave(data.leavename);
await page.waitForTimeout(10000);
let Lurl=page.url();
await expect(Lurl).toContain(data.LeavelistURL);
await page.waitForTimeout(6000);
await lp.NavLeave();
await page.waitForTimeout(10000);
await lp.deleteLeave(data.leavename);
await lp.VerifyLeave(data.leavename);
}
)