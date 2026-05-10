import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('dropdown',async({page})=>{


    await page.goto('https://ui.vision/demo/webtest/frames/');
    //total frames 
    const frames=await page.frames();
    console.log("Number of frames",frames.length);
    //approch 1
    const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill("[name='mytext1']",'Hello');
    await page.waitForTimeout(5000);

})