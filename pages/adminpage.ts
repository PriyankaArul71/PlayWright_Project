import { Page,Locator,expect } from "playwright/test";

class AdminPage{
    page:Page;
    AdminJobBtn:Locator;
   JobTitlesBtn:Locator;
   AddJobTitlesBtn:Locator;
   JobNameField:Locator;
   JobSave:Locator;
   JobList:Locator;
   JobDeleteConfirm:Locator;
        constructor(page:Page){
        this.page=page
        this.AdminJobBtn=page.locator("//span[text()='Job ']")
        this.JobTitlesBtn=page.locator("//a[text()='Job Titles']")
        this.AddJobTitlesBtn=page.locator("//button[text()=' Add ']")
        this.JobNameField=page.locator("//label[text()='Job Title']/../..//input")
        this.JobSave=page.locator("//button[@type='submit']")
         this.JobList=page.locator("//div[@class='oxd-table-cell oxd-padding-cell']//div[text()]")
         this.JobDeleteConfirm=page.locator("//button[text()=' Yes, Delete ']")
   
        }

        async NavJob(){
            await this.AdminJobBtn.click()
    await this.JobTitlesBtn.click()
        }

async addJob(jobname:string){
    
    await this.AddJobTitlesBtn.click()
    await this.JobNameField.fill(jobname)
    await this.JobSave.click()

}
 async deletejob(jobname:string){
        await this.page.locator(`(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${jobname}'])/../..//i[@class='oxd-icon bi-trash']`).click();
        await this.JobDeleteConfirm.click()
            }
    
            async VerifyAdmin(jobname: string) {
    
        let Jobb = this.page.locator(`//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${jobname}']`);
        await expect(Jobb).toHaveCount(0);
            }
}
    
export default AdminPage