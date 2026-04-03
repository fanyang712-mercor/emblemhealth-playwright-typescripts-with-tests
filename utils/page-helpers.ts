import { expect, Page } from '@playwright/test';

export async function openHome(page: Page) {
  await page.goto('/');
  await expect(page).toHaveURL(/emblemhealth\.com/);
}

export async function assertTextVisible(page: Page, text: string) {
  await expect(page.getByText(text, { exact: false }).first()).toBeVisible();
}
