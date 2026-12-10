import { Page,Locator,expect } from "playwright/test";

class LeavePage{
    page:Page;
    LeaveConfigureBtn:Locator;
    LeaveTypesBtn:Locator;
    LeaveAddBtn:Locator;
    LeaveName:Locator;
    LeaveSave:Locator;
    LeaveList:Locator;
    //LeaveDelete: Locator;
    LeaveDeleteConfirm:Locator;
    LeaveRows: Locator;
    constructor(page:Page){
        this.page=page
        this.LeaveConfigureBtn=page.locator("//span[text()='Configure ']")
        this.LeaveTypesBtn=page.locator("//a[text()='Leave Types']")
        this.LeaveAddBtn=page.locator("//button[text()=' Add ']")
        this.LeaveName=page.locator("//label[text()='Name']/../..//input")
        this.LeaveSave=page.locator("//button[@type='submit']")
        this.LeaveList=page.locator("//div[@class='oxd-table-cell oxd-padding-cell']//div[text()]")
        //this.LeaveDelete=page.locator("//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='LEAVENAME']/../..//i[@class='oxd-icon bi-trash']")
        this.LeaveDeleteConfirm=page.locator("//button[text()=' Yes, Delete ']")
        this.LeaveRows = page.locator(".oxd-table-card");

    }
    
async NavLeave(){
    await this.LeaveConfigureBtn.click()
    await this.LeaveTypesBtn.click()
}
async AddLeave(leavename:string){
    await this.LeaveAddBtn.click()
    await this.LeaveName.fill(leavename)
    await this.LeaveSave.click()

}

    async deleteLeave(leavename: string) {

    await this.page.locator(`(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${leavename}'])/../..//i[@class='oxd-icon bi-trash']`).click();

    await this.LeaveDeleteConfirm.click();
        }

        async VerifyLeave(leavename: string) {

    let Leave = this.page.locator(`//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${leavename}']`);
    await expect(Leave).toHaveCount(0);
}
}
export default LeavePage