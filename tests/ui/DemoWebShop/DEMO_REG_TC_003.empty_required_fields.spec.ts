// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_003 - Required fields block empty submission', () => {
  test('DEMO_REG_TC_003 Required fields block empty submission', async ({ page }) => {
    await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));

    await test.step('Leave all required fields empty and submit', async () => {
      await expect(page.getByLabel('First name:', { exact: true })).toBeEmpty();
      await expect(page.getByLabel('Last name:', { exact: true })).toBeEmpty();
      await expect(page.getByLabel('Email:', { exact: true })).toBeEmpty();
      await expect(page.getByLabel('Password:', { exact: true })).toBeEmpty();
      await expect(page.getByLabel('Confirm password:', { exact: true })).toBeEmpty();

      await page.getByRole('button', { name: 'Register', exact: true }).click();

      await expect(page).toHaveURL(/\/register$/);
      await expect(page.getByText('First name is required.', { exact: true })).toBeVisible();
      await expect(page.getByText('Last name is required.', { exact: true })).toBeVisible();
      await expect(page.getByText('Email is required.', { exact: true })).toBeVisible();
      await expect(page.getByText('Password is required.', { exact: true })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
    });
  });
});
