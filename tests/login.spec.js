import { test } from '@playwright/test';

test('Login and manage cookies', async ({ page, context }) => {

  // ✅ Clear cookies before starting (clean session)
  await context.clearCookies();

  // Navigate to login page
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  // ✅ Get cookies before login (will be mostly empty)
  const cookiesBefore = await context.cookies();
  console.log("Cookies before login:", cookiesBefore);

  // Perform login
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator("//button[@type='submit']").click();

  // ✅ Better than waitForTimeout → wait for dashboard


  // ✅ Get cookies after login
  const cookiesAfter = await context.cookies();
  console.log("Cookies after login:", cookiesAfter);

  // ✅ Example: Add a custom cookie
  await context.addCookies([
    {
      name: 'test_cookie',
      value: 'sheetal123',
      domain: 'opensource-demo.orangehrmlive.com',
      path: '/',
    }
  ]);

  // Verify added cookie
  const updatedCookies = await context.cookies();
  console.log("After adding cookie:", updatedCookies);

  // ✅ Save storage state (cookies + localStorage)
  await context.storageState({ path: 'test_data/authentication.json' });

  // ✅ Optional: Clear cookies after test
  await context.clearCookies();
  console.log("Cookies cleared");

});