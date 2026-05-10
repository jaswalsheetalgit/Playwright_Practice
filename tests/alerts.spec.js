import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('alert with OK',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //Mulitple options to select//
  // Enabling alert handling    
  page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('alert')
    expect(dialog.message()).toContain('I am an alert box!')
    await dialog.accept();
 })
  await page.click("//*[@id='alertBtn']");
  

});

test('confrimation alert',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //Mulitple options to select//
  // Enabling alert handling    
  page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a button!')
    await dialog.dismiss();
 })
  await page.click("//*[@id='confirmBtn']");
  

});

test('prompt alert',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    //Mulitple options to select//
  // Enabling alert handling    
  page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('prompt')
    expect(dialog.message()).toContain('Please enter your name:')
    await dialog.accept('Sheetal Jaswal');
 })
  await page.click("//*[@id='promptBtn']");
  

});

test('screenshot for alerts', async({page})=>{

  await page.goto('https://testautomationpractice.blogspot.com/');
  
  // Screenshot before alert
  await page.screenshot({path: 'screenshots/alert-before.png'});
  
  // Handle alert and take screenshot during alert
  page.on('dialog', async dialog => {
    await page.screenshot({path: 'screenshots/alert-during.png'});
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
  });
  
  // Trigger alert
  await page.click("//*[@id='alertBtn']");
  
  // Screenshot after alert
  await page.screenshot({path: 'screenshots/alert-after.png'});

});

