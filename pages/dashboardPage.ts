import { Page,Locator } from "playwright/test";

class DashboardPage{
    page:Page;
    PimBtn:Locator;
    LeaveBtn:Locator;
    AdminBtn:Locator;
    Logoutmenu:Locator;
    LogoutBtn:Locator;

    constructor(page:Page){
        this.page=page
        this.PimBtn=page.locator("//span[text()='PIM']")
        this.LeaveBtn=page.locator("//span[text()='Leave']")
        this.AdminBtn=page.locator("//span[text()='Admin']")
        this.Logoutmenu=page.locator(".oxd-userdropdown-icon")
        this.LogoutBtn=page.locator("//a[text()='Logout']")
    }
    async pim(){
        await this.PimBtn.click()
    }
    async admin(){
        await this.AdminBtn.click()
    }
    async leave(){
        await this.LeaveBtn.click()
    }
    async logout(){
        await this.Logoutmenu.click()
        await this.LogoutBtn.click()
    }

}
export default DashboardPage