import { test, expect } from '@playwright/test';

test('Multiple Tabs', async ({ page, context }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // Start waiting for new tab BEFORE clicking
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),     // listen for new tab
    page.locator("//button[text()='New Tab']").click() // action that opens tab
  ]);

  await newPage.waitForLoadState();

  const title = await newPage.title();
  console.log('Title of new tab:', title);
  await page.bringToFront();
  

 
});