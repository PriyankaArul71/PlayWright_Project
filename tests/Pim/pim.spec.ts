import{expect,test} from "@playwright/test"
import data from "D:/Playwright/PwPractice/testdata/data.json"
import LoginPage from "D:/Playwright/PwPractice/pages/loginPage"
import DashboardPage from "D:/Playwright/PwPractice/pages/dashboardPage"
import PIMPage from "D:/Playwright/PwPractice/pages/pimPage"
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



test("test1-EditandDelete",async({page})=>{
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1920, height: 1080 });
let dp=new DashboardPage(page);    
let pp=new PIMPage(page);   
await dp.pim();
await page.waitForTimeout(6000);
await pp.addEmp(data.firstname,data.lastname,data.empid);
await page.waitForTimeout(8000);
let purl=page.url();
await expect(purl).toContain(data.PersonalDetailsURL);
await page.waitForTimeout(6000);
await dp.pim();
await pp.SearchEmp(data.lastname,data.empid);
await page.waitForTimeout(8000);
await pp.editEmp(data.PersonalDetailsURL,data.editname);
await dp.pim();
await pp.SearchEmp(data.lastname,data.empid);
await pp.VerifyandDeleteEmp(data.editname);

}
)

test.only("test2-Delete",async({page})=>{
    test.setTimeout(80000);
    await page.setViewportSize({ width: 1920, height: 1080 });
let dp=new DashboardPage(page);    
let pp=new PIMPage(page);   
await dp.pim();
await page.waitForTimeout(6000);
await pp.addEmp(data.firstname,data.lastname,data.empid);
await page.waitForTimeout(8000);
let purl=page.url();
await expect(purl).toContain(data.PersonalDetailsURL);
await page.waitForTimeout(6000);
await dp.pim();
await pp.SearchEmp(data.lastname,data.empid);
await page.waitForTimeout(8000);
await pp.deleteEmp(data.lastname,);

}
)