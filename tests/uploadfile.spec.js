import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('Single file',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
        await page.waitForTimeout(5000);


    await page.locator("//input[@id='singleFileInput']").setInputFiles('tests\\Files\\testpdf1.pdf');
    await page.locator("//button[text()='Upload Single File']").click();

    await page.waitForTimeout(5000);


})

test.only('Multiple file',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);

    await page.locator("//input[@id='multipleFilesInput']").setInputFiles(['tests\\Files\\testpdf1.pdf','tests\\Files\\testpdf1.pdf']);
    await page.locator("//button[text()='Upload Multiple Files']").click();

    await page.waitForTimeout(5000);

})