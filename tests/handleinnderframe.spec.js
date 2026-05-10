import {test,expect} from '@playwright/test'

//how to write test cases we required test block//

test('handle innder frame ',async({page})=>{


    await page.goto('https://ui.vision/demo/webtest/frames/');
    //total frames 
    const frames=await page.frames();
    console.log("Number of frames",frames.length);
    //approch 1
    const frame3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
  //  await frame3.fill("[name='mytext3']",'Hello');

    //nested frame
   const childframes3=await frame3.childFrames();
   childframes3[0].locator("//*[@id='i6']/div[3]/div").check();
    await page.waitForTimeout(5000);

})