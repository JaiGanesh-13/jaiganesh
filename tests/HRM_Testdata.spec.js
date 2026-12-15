const{test,expect}= require('@playwright/test')
const LoginPage = require('../Pages/LoginPage')
const fillTestData = require('../TestData/testData_HRM')

fillTestData.forEach((data)=>{

    test(`Enter Multiple Input ${data.userName} and ${data.password}`,async({page})=>{

        let login = new LoginPage(page);

       await login.navigateHrmLoginPage();
       await login.enterUsername(data.userName);
       await login.enterPassword(data.password);
       await  login.clickLoginBtn();

     })
})