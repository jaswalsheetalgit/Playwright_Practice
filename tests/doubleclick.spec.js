import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('double click',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    const button = await page.locator("//button[text()='Copy Text']");
    //right click//
    await button.dblclick();

    const input=await page.locator("//input[@id='field2']");
    await expect(input).toHaveValue('Hello World!');

    await page.waitForTimeout(5000);
  

})