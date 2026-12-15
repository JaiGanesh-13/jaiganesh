const{test,expect}= require('@playwright/test')
const LoginPage = require('../Pages/NakuriLogin')
const fillTestData = require('../TestData/testData_Nakuri')

fillTestData.forEach((data)=>{

    test(`Enter Multiple Input ${data.username} and ${data.password}`,async({page})=>{

        let login = new LoginPage(page);

       await login.navigateNakuriLoginPage();
    //    await this.page.waitForTimeout(3000);
       await login.enterUsername(data.username);
    //    await this.page.waitForTimeout(3000);
       await login.enterPassword(data.password);
    //    await this.page.waitForTimeout(3000);
       await  login.clickLoginBtn();

     })
})