//const {test,expect}=require('@playwright/test')
import {test,expect} from '@playwright/test'

test('locators',async({page})=>{


    await page.goto('https://www.demoblaze.com/index.html');
    //click at login button//
    await page.locator('id=login2').click();
    //second way
   // await page.click('id=login2');
   //provide username

   await page.locator('#loginusername').fill("sheetal");
   await page.fill('#loginpassword','password');

   //click on logib button
   await page.click("//button[text()='Log in']");

    //verify login element visible link presence 
    const login = await page.locator("//button[text()='Log in']");
    await expect(login).toBeVisible();
 await page.click("(//button[@class='btn btn-secondary' and text()='Close'])[3]");
 const links = await page.$$('a');
 for(const link of links)
{
    const linktext=await link.textContent();
    console.log(linktext);
}


    await page.waitForTimeout(5000);



    


})
