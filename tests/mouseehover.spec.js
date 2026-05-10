import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('mousehover',async({page})=>{


    await page.goto('https://demo.opencart.com/');
    await page.waitForTimeout(10000);
     const desktop= await page.locator("//a[text()='Desktops']");
     const pc = await  page.locator("//*[@id='narbar-menu']/ul/li[1]/div/div/ul/li[2]/a");
     desktop.hover();
     pc.hover();
    await page.waitForTimeout(5000);
   


})