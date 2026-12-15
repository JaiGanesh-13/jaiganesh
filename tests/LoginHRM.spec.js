const{test,expect}=require('@playwright/test')
const LoginPage = require('../Pages/LoginPage')
const PIM = require('../Pages/PIM')
const Add_Employee = require("../Pages/Add_Employee")

// test('Login to OrangeHRM Page',async({page})=>{

//     let loginPage = new LoginPage(page);

//     await loginPage.navigateHrmLoginPage()
//     //await logiPage.login("Admin","admin123")

//     await loginPage.enterUsername("Admin")
//     await loginPage.enterPassword("admin123")
//     await loginPage.clickLoginBtn()

//     await page.waitForTimeout(3000);
// })

// test('Enter the Credentials In Pim',async({page})=>{
//  let loginPage = new LoginPage(page);

//     await loginPage.navigateHrmLoginPage()
//     //await logiPage.login("Admin","admin123")

//     await loginPage.enterUsername("Admin")
//     await loginPage.enterPassword("admin123")
//     await loginPage.clickLoginBtn()

//     let pim = new PIM(page);

//     await pim.clickPimOption()
    
//     await pim.enterEmpName("Jai")
    
//     await pim.enterEmpId("90922")
    
//     await pim.selectEmploymentStatus('Full-Time Permanent');

//     await pim.selectIncludeDrop('Current and Past Employees');
    
// })
test('Add a new employee',async({page})=>{
let loginPage = new LoginPage(page);

    await loginPage.navigateHrmLoginPage()
    //await logiPage.login("Admin","admin123")

    await loginPage.enterUsername("Admin")
    await loginPage.enterPassword("admin123")
    await loginPage.clickLoginBtn()

    let pim = new PIM(page);

    await pim.clickPimOption()

    let addEmployee = new Add_Employee(page)

    await addEmployee.clickAddBtn();
    await addEmployee.enterfirstName("Jai")
    await addEmployee.entermiddleName("Ganesh")
    await addEmployee.enterlastName("Selvam")
    // await page.waitForTimeout(3000);
    await addEmployee.clickEmpIdSection();
    // await page.waitForTimeout(3000);
    await addEmployee.enterValueEmpId("4567")
    await page.waitForTimeout(3000);
    await addEmployee.saveEmployee();

})