import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('input',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    await expect(page.locator("//*[@id='name']")).toBeVisible();
    await expect(page.locator("//*[@id='name']")).toBeEmpty();
    await expect(page.locator("//*[@id='name']")).toBeEditable();
     await expect(page.locator("//*[@id='name']")).toBeEnabled();
    await page.locator("//*[@id='name']").fill("Sheetal");

    await page.waitForTimeout(5000);

})