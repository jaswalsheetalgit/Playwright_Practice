import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('double click',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    const drag = await page.locator("//div[@id='draggable']");
    const drop = await page.locator("//div[@id='droppable']");
    await page.waitForTimeout(5000);


    //approach 1
    // await drag.hover();
    // await page.mouse.down();
    // await page.waitForTimeout(5000);
    // await drop.hover();
    // await page.mouse.up();
    // await page.waitForTimeout(5000);

    //approach 2

    await drag.dragTo(drop);
    await page.waitForTimeout(5000);




   

})