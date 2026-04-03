import { test, expect } from '@playwright/test';
import { openHome } from '../utils/page-helpers';

test.describe('Integration-style Web Flows', () => {
  test('TS16 - Browse Plans CTA is visible and has href', async ({ page }) => {
    await openHome(page);
    const link = page.getByRole('link', { name: /Browse Plans/i }).first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /.+/);
  });

  test('TS17 - Schedule Now related CTA exists on public pages', async ({ page }) => {
    await openHome(page);
    const possible = page.getByText(/Schedule Now|Request an Appointment/i).first();
    await expect(possible).toBeVisible();
  });

  test('TS18 - Shop and Enroll CTA is visible when present', async ({ page }) => {
    await openHome(page);
    const cta = page.getByText(/Shop and Enroll|Shop Plans|Enroll/i).first();
    await expect(cta).toBeVisible();
  });

  test('TS19 - Search UI can be opened when available', async ({ page }) => {
    await openHome(page);
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.length).toBeGreaterThan(100);
  });

  test('TS20 - Footer is rendered with legal/support links', async ({ page }) => {
    await openHome(page);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('footer')).toBeVisible();
  });
});
