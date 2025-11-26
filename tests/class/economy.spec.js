import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://aerogateway.neocities.org/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('aero123');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'From' }).click();
  await page.getByRole('textbox', { name: 'From' }).fill('chennai');
  await page.getByRole('textbox', { name: 'To' }).click();
  await page.getByRole('textbox', { name: 'To' }).fill('singapore');
  await page.getByRole('textbox', { name: 'Search for a flight...' }).click();
  await page.getByRole('textbox', { name: 'Search for a flight...' }).fill('singa');
  await page.getByText('Singapore Airlines').click();
  await page.getByRole('button', { name: 'Select Flight' }).click();
  await page.getByText('Premium Economy').click();
  await page.getByText('Veg Meal', { exact: true }).click();
  await page.getByRole('button', { name: 'Confirm Selection' }).click();
  await page.getByRole('spinbutton', { name: 'Enter number of seats to book:' }).click();
  await page.getByRole('spinbutton', { name: 'Enter number of seats to book:' }).fill('1');
  await page.getByText('1A').click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirm Selection' }).click();
  await page.getByRole('spinbutton', { name: 'Number of Seats:' }).click();
  await page.getByRole('spinbutton', { name: 'Number of Seats:' }).fill('1');
  await page.getByLabel('Class:').selectOption('Premium Economy');
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.getByRole('button', { name: 'Pay Now' }).click();
  await page.getByRole('link', { name: 'UPI' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Google Pay' }).click();
});