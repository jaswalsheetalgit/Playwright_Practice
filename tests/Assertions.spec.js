import { test, expect } from '@playwright/test';

test('Assertions', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  //page have a url
  await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
  //page have a Title
  await expect(page).toHaveTitle('STORE');
  //Elemenmt should be visible
  const logo=await page.locator("//a[@class='nav-link' and text()='Home ']");
  await  expect(logo).toBeVisible();
  //Element is enabled
  const elementenabled = await page.locator("//a[@class='nav-link' and text()='Contact']");
  await expect(elementenabled).toBeEnabled();
  // to have text
  await expect(elementenabled).toHaveText('Contact');
  //to contains text
  await expect(logo).toContainText('Home');
  //to have value
  await page.locator("//a[@id='login2']").click();
  const username=await page.locator("//*[@id='loginusername']");
  await username.fill('Sheetal');
  await expect(username).toHaveValue('Sheetal');
  






});