import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('Homepage',async({page})=>{


    await page.goto('https://www.demoblaze.com/index.html');
    //capture the title//
    const pageTitle=await page.title();
    console.log('page title is:', pageTitle);

    //assertions//
    await expect(page).toHaveTitle('STORE');
    const pageurl=await page.url();
    console.log(pageurl);

    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

    await page.close();


})