import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('radio button',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    await page.locator("//*[@id='male']").check();
    await expect(page.locator("//*[@id='male']")).toBeChecked();
    await expect(page.locator("//*[@id='male']").isChecked()).toBeTruthy();
     await page.waitForTimeout(5000);

})