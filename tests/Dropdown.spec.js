import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('dropdown',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator("#country").selectOption('India')
    await page.locator("#country").selectOption({value:'uk'});
    


    //ASSERTIONS


    await page.waitForTimeout(5000);

})