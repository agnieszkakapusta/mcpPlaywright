import { test, expect } from '@playwright/test';

test('Verify Client Work text visibility', async ({ page }) => {
  // Navigate to the EPAM website
  await page.goto('https://www.epam.com/');

  // Click on "Services" from the header menu
  await page.locator('header').getByRole('link', { name: 'Services' }).click();

  // Click the "Explore Our Client Work" link
  await page.locator('a', { hasText: 'Explore Our Client Work' }).click();

  // Verify that the "Client Work" text is visible on the page
  const clientWorkText = await page.locator('text=Client Work');
  await expect(clientWorkText).toBeVisible();
});