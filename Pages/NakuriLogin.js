class NakuriLogin{
    constructor(page) {
        this.page = page;
        this.userName = page.locator("//input[@id='usernameField']")
        this.passWord = page.locator("//input[@id='passwordField']")
        this.loginBtn = page.locator("//button[text()='Login']")
        

    }
    async navigateNakuriLoginPage(){
        await this.page.goto("https://www.naukri.com/nlogin/login")

    }
     async enterUsername(name){
        await this.userName.click();
       await this.userName.fill(name);

    }
    async enterPassword(password){
      await this.passWord.click();
      await  this.passWord.fill(password)
    }
    async clickLoginBtn(){

       await this.loginBtn.click();
    }
    
}
module.exports=NakuriLogin