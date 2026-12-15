class Add_Employee{
    constructor(page){
        this.page = page

        this.addBtn = page.locator("//button[text()=' Add ']")
        this.firstName = page.locator("//input[@name='firstName']")
        this.middleName = page.locator("//input[@name='middleName']")
        this.lastName = page.locator("//input[@name='lastName']")
        this.empId = page.locator("//label[text()='Employee Id']/../following-sibling::div//input")
        this.saveBtn = page.locator("//button[text()=' Save ']")
    }
    async clickAddBtn(){
        await this.addBtn.click();
    }
    async enterfirstName(name){
await this.firstName.fill(name)
    }
    async entermiddleName(name){
        await this.middleName.fill(name)
    }
    async enterlastName(name){
        await this.lastName.fill(name)
    }
    async clickEmpIdSection(){
        await this.empId.click();
        await this.empId.clear();       
    }
     async enterValueEmpId(number){
        
        await this.empId.fill(String(number), { timeout: 15000 });       
    }
    async saveEmployee(){
         await this.saveBtn.waitFor({state: 'visible' });
        await this.saveBtn.click();
    }
    
}
module.exports=Add_Employee