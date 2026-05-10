import { test, expect } from '@playwright/test';
import { Loginpage } from '../Pages/Loginpage';
import { homepage } from '../Pages/homepage';

test('test',async({page})=>{
    //create a objecty of login class
    const login = new Loginpage(page);
    await login.gotOLoginButton();
    await login.login('Sheetal1','Sheetal@1998');
    await page.waitForTimeout(3000);


    const home = new homepage(page);
    await home.addProducttocart('Samsung galaxy s6');
    await page.waitForTimeout(3000);
})