import { Page,Locator } from "playwright/test";

class LoginPage{
    page:Page;
    Username:Locator;
    Password:Locator;
    LoginBtn:Locator;

    constructor(page:Page){
         this.page=page
         this.Username=page.locator("//input[@name='username']")
         this.Password=page.locator("//input[@name='password']")
         this.LoginBtn=page.locator("//button[@type='submit']")
    }

    async orangeLogin(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.Username.fill(username)
        await this.Password.fill(password)
        await this.LoginBtn.click()
    }
}
export default LoginPage;