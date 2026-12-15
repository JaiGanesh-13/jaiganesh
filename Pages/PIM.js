const { start } = require("node:repl")

class PIM{
    constructor(page) {
        this.page=page
        this.pimOption = page.locator("(//span[text()='PIM'])[1]")
        this.empName = page.locator("(//input[@placeholder='Type for hints...'])[1]")
        this.empId = page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
        this.empStatusdrop = page.locator("(//*[@class='oxd-select-text--after'])[1]")
          // Employment Status dropdown
        this.employmentStatusDropdown = page
            .locator('(//i[@class="oxd-icon bi-caret-down-fill oxd-select-text--arrow"])[1]');
        this.includeDrop = page.locator("(//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[2]");
     this.supervisorName = page.locator("(//input[@placeholder='Type for hints...'])[2]")

    

        // Dropdown options
        this.dropdownOptions = (option) =>
            page.getByText(option, { exact: true });

    }
    async clickPimOption() {
        
        await this.pimOption.click();
    }
     async enterEmpName(name){

       await this.empName.fill(name)

    }
    async enterEmpId(id){

      await  this.empId.fill(id)
    }

   async selectEmploymentStatus(status) {

        // Open custom dropdown
        await this.employmentStatusDropdown.click();

        // Select required option
        const option = this.dropdownOptions(status);

        await option.waitFor({ state: 'visible' });
        await option.click();
    }
    async selectIncludeDrop(include){
 
        await this.includeDrop.click();

        //Select required option
        const option = this.dropdownOptions(include)
       await 
        await option.click();
        }
        async enterSupervisorName(name){

       await this.supervisorName.fill(name)

    }

}
module.exports=PIM