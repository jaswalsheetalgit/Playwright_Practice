import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('WebTable',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    const table = await page.locator('#productTable');
    //total number of rows and coloums
    const columns = await table.locator('thead tr th');
    console.log("Total number of columns ", await columns.count())

    const row=await table.locator('tbody tr');
    console.log("Total number of rows ", await row.count())
    expect(await row.count()).toBe(5);

    //print all the rows
    for(let i=0;i<await row.count();i++)
    {
        const rowdata=row.nth(i);
        console.log(await rowdata.innerText());
    }
    await page.locator("(//*[@id='productTable']/tbody//following::td[text()='Smartphone']//following::input)[1]").click();
    await page.waitForTimeout(5000);




})