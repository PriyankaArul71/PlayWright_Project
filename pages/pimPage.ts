import { Page,Locator,expect } from "playwright/test";

class PIMPage{
    page:Page;
    AddEmpBtn:Locator;
    FirstName:Locator;
    LastName:Locator;
    EmployeeId:Locator;
    EmpSave:Locator;
    EmpNameField:Locator;
    EmpIdField:Locator;
    SearchBtn:Locator;
    Editbtn:Locator;
    EditName:Locator;
    EditSavebtn:Locator;
    DeleteBtn:Locator;
    EmpLNamelist:Locator;
    EmpFNamelist:Locator;
    EmpIdlist:Locator;
    ConfirmDeleteBtn:Locator;

    constructor(page:Page){
        this.page=page
        this.AddEmpBtn=page.locator("//a[text()='Add Employee']")
        this.FirstName=page.locator("//input[@name='firstName']")
        this.LastName=page.locator("//input[@name='lastName']")
        this.EmployeeId=page.locator("//label[text()='Employee Id']/../..//input")
        this.EmpSave=page.locator("//button[@type='submit']")
        this.EmpNameField=page.locator("//label[text()='Employee Name']//../..//input")
        this.EmpIdField=page.locator("//label[text()='Employee Id']//../..//input")
        this.SearchBtn=page.locator("//button[@type='submit']")
        this.EmpLNamelist=page.locator("(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()])[3]")
        this.EmpFNamelist=page.locator("(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()])[2]")
        this.EmpIdlist=page.locator("(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()])[1]")
        this.EditName=page.locator("//input[@name='firstName']")
         this.EditSavebtn=page.locator("(//button[text()=' Save '])[1]")
        this.Editbtn=page.locator("(//i[@class='oxd-icon bi-pencil-fill'])[1]")
        this.DeleteBtn=page.locator("(//i[@class='oxd-icon bi-trash'])[1]")
        this.ConfirmDeleteBtn=page.locator("//button[text()=' Yes, Delete ']")
    }

    async addEmp(firstname:string,lastname:string,empid:string){
        await this.AddEmpBtn.click()
        await this.FirstName.fill(firstname)
        await this.LastName.fill(lastname)
        await this.EmployeeId.fill(empid)
        await this.EmpSave.click()
    }

     async SearchEmp(lastname:string,empid:string){
        await this.EmpNameField.fill(lastname)
        await this.EmpIdField.fill(empid)
        await this.SearchBtn.click()
    }
    
     async editEmp(checkpurl:string,editname:string){
         
        await this.Editbtn.click()
        await expect(this.page.url()).toContain(checkpurl)
        await this.EditName.waitFor({ state: 'visible' })
        await this.page.waitForTimeout(2000)
         await this.EditName.clear()
         await this.page.waitForTimeout(2000)
         await this.EditName.click()
        await this.page.keyboard.type(editname)
        await this.EditSavebtn.click()
        
            }

    
    async VerifyandDeleteEmp(editname:string){
         await this.page.locator(`(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${editname} '])/../..//i[@class='oxd-icon bi-trash']`).click();
        await this.ConfirmDeleteBtn.click()
            }
    
     async deleteEmp(lastname:string){
       
        await this.page.locator(`(//div[@class='oxd-table-cell oxd-padding-cell']//div[text()='${lastname}'])/../..//i[@class='oxd-icon bi-trash']`).click();
        await this.ConfirmDeleteBtn.click()
            } 
}

export default  PIMPage