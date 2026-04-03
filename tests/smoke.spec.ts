import { test, expect } from '@playwright/test';
import { openHome, assertTextVisible } from '../utils/page-helpers';
import { expectedHomePageLabels } from '../utils/test-data';

test.describe('Smoke Suite', () => {
  test('TS01 - homepage loads successfully', async ({ page }) => {
    await openHome(page);
    await expect(page).toHaveTitle(/EmblemHealth/i);
  });

  test('TS02 - key CTA buttons are visible', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Find a Doctor');
    await assertTextVisible(page, 'Sign In');
    await assertTextVisible(page, 'Browse Plans');
  });

  test('TS03 - top navigation entry points render', async ({ page }) => {
    await openHome(page);
    for (const label of expectedHomePageLabels) {
      await assertTextVisible(page, label);
    }
  });

  test('TS04 - Popular Tasks section is visible', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Popular Tasks');
  });

  test('TS05 - Find Your Plan content exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Find Your Plan');
  });
});
