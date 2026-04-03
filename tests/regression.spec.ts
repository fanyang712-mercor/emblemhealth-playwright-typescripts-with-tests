import { test, expect } from '@playwright/test';
import { openHome, assertTextVisible } from '../utils/page-helpers';

test.describe('Regression Suite', () => {
  test('TS06 - Find a Doctor link is present and enabled', async ({ page }) => {
    await openHome(page);
    const locator = page.getByRole('link', { name: /Find a Doctor/i }).first();
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
  });

  test('TS07 - Sign In link is present and enabled', async ({ page }) => {
    await openHome(page);
    const locator = page.getByRole('link', { name: /Sign In/i }).first();
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
  });

  test('TS08 - Contact Us page opens', async ({ page }) => {
    await page.goto('/contact-us');
    await expect(page).toHaveURL(/contact-us/);
    await assertTextVisible(page, 'Member Services');
  });

  test('TS09 - Neighborhood Care section exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Neighborhood Care');
  });

  test('TS10 - Live Well section exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Live Well');
  });

  test('TS11 - Our Plans section exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Our Plans');
  });

  test('TS12 - Essential Plan content exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Essential Plan');
  });

  test('TS13 - Individual and Family plan content exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Individuals and Families');
  });

  test('TS14 - Medicare plan content exists', async ({ page }) => {
    await openHome(page);
    await assertTextVisible(page, 'Medicare');
  });

  test('TS15 - Contact/help content is discoverable from public pages', async ({ page }) => {
    await page.goto('/contact-us');
    await assertTextVisible(page, 'General Customer Service');
  });
});
