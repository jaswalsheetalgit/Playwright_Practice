import { test, expect } from './fixtures';

test('my test', async ({ myFixture }) => {
  const { page } = myFixture;

  const input = myFixture.locator("//input[@id='field2']");
  await expect(input).toHaveValue('Hello World!');

  await myFixture.waitForTimeout(5000);
});

