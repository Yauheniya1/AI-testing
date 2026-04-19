import { test, expect } from '@playwright/test';

test('EPAM: navigate Services → Explore Our Client Work → verify Client Work text', async ({ page }) => {
  await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

  // Header menu: "Services" (can be a link or a button depending on responsive state)
  const servicesMenu = page
    .getByRole('link', { name: /^Services$/ })
    .or(page.getByRole('button', { name: /^Services$/ }));

  await servicesMenu.click();

  // Click the link in the Services area/dropdown/page
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page).toHaveURL(/\/services\/client-work\/?$/);

  // Verify "Client Work" is visible
  await expect(page.getByRole('heading', { name: /^Client Work$/ })).toBeVisible();
});
