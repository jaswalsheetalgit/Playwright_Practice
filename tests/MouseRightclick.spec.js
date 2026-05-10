import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('Mouse right vlick',async({page})=>{


    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    //capture the title//
    const button = await page.locator("//span[text()='right click me']");
    //right click//
    await button.click({button:'right'});

    await page.waitForTimeout(5000);
  

})