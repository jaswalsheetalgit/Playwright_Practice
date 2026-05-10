import {test,expect} from '@playwright/test'

test('locators builtin',async({page})=>{


    await page.goto('https://www.demoblaze.com/index.html');
    //click at login button//
    const logo= await page.getByAltText('First slide');
    await expect(logo).toBeVisible();

})
