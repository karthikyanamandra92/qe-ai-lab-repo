// Preconditions: Breezewood Hotels app is running (any mode);
// seeded property BLR-001 (Breezewood Residency Bengaluru) is available.
import { test, expect } from '@playwright/test';
import tc from './test-data/TC-001.json';

test('TC-001: Search for Bengaluru hotels returns seeded property', async ({ page }) => {
  await page.goto(tc.navigation.path);

  await page.getByTestId('destination-input').fill(tc.data.destination);
  await page.getByTestId('check-in-input').fill(tc.data.checkIn);
  await page.getByTestId('check-out-input').fill(tc.data.checkOut);
  await page.getByTestId('rooms-input').fill(String(tc.data.rooms));
  await page.getByTestId('adults-input').fill(String(tc.data.adults));
  await page.getByTestId('search-submit').click();

  await expect(page.getByTestId('property-name')).toContainText(tc.expected.propertyNameVisible);
  await expect(page.getByTestId('nightly-rate')).toBeVisible({
    visible: tc.expected.nightlyRateVisible,
  });
});
