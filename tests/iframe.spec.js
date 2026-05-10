import {test,expect} from '@playwright/test'

test('iframe',async({page})=>
{

    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.frameLocator("frame[src='frame_1.html']").locator("//input[@name='mytext1']").fill("sheetal");
})

test('iframesecond approch by url',async({page})=>
{

    await page.goto('https://ui.vision/demo/webtest/frames/');
    const framename = page.frame({ url: /frame_2.html/ });
     await framename.locator("//input[@name='mytext2']").fill("sheetal");
  

})

test('handling nested frame',async({page})=>
{

    await page.goto('https://ui.vision/demo/webtest/frames/');
    const iframeparentFrame = await page.locator("/html/body/center/iframe");
    const frame = await iframeparentFrame.contentFrame();
    await frame.locator('#i9');
     
    
  

})