import {test,expect} from '@playwright/test'

test('practice test',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator("//*[@name='username']").fill('Admin');
    console.log('username eneter');
    await page.locator("//*[@name='password']").fill('admin123');
    console.log('password enter');
    await page.locator("//*[@type='submit']").click();
})