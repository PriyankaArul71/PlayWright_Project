import { Page, Locator } from "@playwright/test"

class Sauce {
    page: Page;
    Username: Locator;
    Password: Locator;
    Submit: Locator;
    Assertion:Locator;
    Sort:Locator;
    AddtoCart:Locator;
    Cart:Locator;
    Checkout:Locator;
    Firstname:Locator;
    Lastname:Locator;
    PostalCode:Locator;
    Continue:Locator;
    Total:Locator;
    Finish:Locator;
    ThankYouMessage:Locator;
    Logoutmenu:Locator;
    Logout:Locator;
    

     constructor(page: Page) {

        this.page = page
        this.Username = page.locator("//input[@id='user-name']")
        this.Password = page.locator("//input[@id='password']")
        this.Submit = page.locator("//input[@type='submit']")
        this.Assertion = page.locator("//div[@class='app_logo']")
        this.Sort = page.locator("//select[@aria-label='Sort products']")
        this.AddtoCart = page.locator("//div[@data-test='inventory-item-name']/../../..//button")
        this.Cart = page.locator("//div[@id='shopping_cart_container']")
        this.Checkout = page.locator("#checkout")
        this.Firstname = page.locator("#first-name")
        this.Lastname = page.locator("#last-name")
        this.PostalCode = page.locator("#postal-code")
        this.Continue = page.locator("#continue")
        this.Total = page.locator("//div[@data-test='total-label']")
         this.Finish = page.locator("#finish")
        this.ThankYouMessage = page.locator("//div[@id='checkout_complete_container']//h2")
        this.Logoutmenu = page.locator("#react-burger-menu-btn")
        this.Logout = page.locator("#logout_sidebar_link")
     }

      async launchUrl(url: string) {
        await this.page.goto(url)
    }
    async login(username: string, password: string) {
        await this.Username.fill(username)
        await this.Password.fill(password)
        await this.Submit.click()

    }
    async assertion(option:string){
await this.Assertion.click()
    }
     async sort(option:string){
await this.Sort.selectOption(option)
    }
    async addtocart(){
await this.AddtoCart.first().click()
    }
     async cart(){
await this.Cart.click()
    }
     async checkout(){
await this.Checkout.click()
    }
    async checkoutpage(first:string,last:string,postal:string){
await this.Firstname.fill(first)
await this.Lastname.fill(last)
await this.PostalCode.fill(postal)
await this.Continue.click()
    }
    async summary(){
await this.Finish.click()
    }
async Loggingout(){
await this.Logoutmenu.click()
await this.Logout.click()
    }
}

export default Sauce