import { test as base } from '@playwright/test';

// extend base test
export const test = base.extend({
  
  // custom fixture
    myFixture: async ({ page }, use) => {
     await page.goto('https://testautomationpractice.blogspot.com/');
    //capture the title//
    const button = await page.locator("//button[text()='Copy Text']");
    //right click//
    await button.dblclick();


    // pass fixture to test
    await use(page);

    // cleanup (optional)
    await page.close();
  }

});

export const expect = test.expect;


