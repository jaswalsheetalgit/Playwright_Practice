import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('skiplogin',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    
    await page.waitForTimeout(5000);


   
   


})