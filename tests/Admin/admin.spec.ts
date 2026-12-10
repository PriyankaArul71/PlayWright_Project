import{expect,test} from "@playwright/test"
import data from "D:/Playwright/PwPractice/testdata/data.json"
import LoginPage from "D:/Playwright/PwPractice/pages/loginPage"
import DashboardPage from "D:/Playwright/PwPractice/pages/dashboardPage"
import PIMPage from "D:/Playwright/PwPractice/pages/pimPage"
import LeavePage from "../../pages/leavetype"
import AdminPage from "../../pages/adminpage"
import dotenv from "dotenv"
import { log } from "console"
dotenv.config({override:true})


test.beforeAll(async()=>{
    console.log("database connectivity--Beforeall");   
    })

test.beforeEach(async({page})=>{
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1920, height: 1080 });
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



test("test1-Admin",async({page})=>{
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1920, height: 1080 });
let dp=new DashboardPage(page);    
let ap=new AdminPage(page);   
await dp.admin();
await page.waitForTimeout(6000);
await ap.NavJob();
await ap.addJob(data.jobname);
await page.waitForTimeout(8000);
let Jurl=page.url();
await expect(Jurl).toContain(data.JoblistURL);
await page.waitForTimeout(6000);
await ap.NavJob();
await page.waitForTimeout(10000);
await ap.deletejob(data.jobname);

}
)