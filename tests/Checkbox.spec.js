import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('Checkbox',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    await page.locator("//*[@id='sunday' and @type='checkbox']").check();
    await expect(page.locator("//*[@id='sunday' and @type='checkbox']")).toBeChecked();

    const checkboxes=["//*[@id='monday' and @type='checkbox']","//*[@id='tuesday' and @type='checkbox']","//*[@id='wednesday' and @type='checkbox']"]

    for(const checkbox of checkboxes)
    {
      await page.locator(checkbox).check();
    }
     for(const checkbox of checkboxes)
    {
       if(page.locator(checkbox).isChecked())
       {
      await page.locator(checkbox).uncheck();
       }
    }

    await page.waitForTimeout(5000);



})