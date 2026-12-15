class LoginPage{
    constructor(page) {
        this.page = page;
        this.userName = page.locator("//input[@name='username']")
        this.passWord = page.locator("//input[@name='password']")
        this.loginBtn = page.locator("//button[@type='submit']")
        

    }
    async navigateHrmLoginPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    }
     async enterUsername(name){

        //await page.locator("").fill(name)
       await this.userName.fill(name)

    }
    async enterPassword(password){

      await  this.passWord.fill(password)
    }
    async clickLoginBtn(){

       await this.loginBtn.click();
    }

    async login(userName,password){
        await this.userName.fill(userName)
        await this.passWord.fill(password)
        await this.loginBtn.click(); 
    }
    
}
module.exports=LoginPage