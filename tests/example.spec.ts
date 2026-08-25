import { test, expect } from '@playwright/test';

test('verify Playwright title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
});
test('click get started link', async ({ page }) => {

  await page.goto('https://playwright.dev/');

  await page.getByRole('link', { name: 'Get started' }).click();

  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

});
test('fill input fields', async ({ page }) => {

  await page.goto('https://www.w3schools.com/html/html_forms.asp');

await page.getByLabel('First name:').fill('Nusrat');
await page.getByLabel('Last name:').fill('Jahan');

});