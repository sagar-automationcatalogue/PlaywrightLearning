// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_007 - Reject malformed email', () => {
  test('DEMO_REG_TC_007 Reject malformed email', async ({ page }) => {
    await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));

    await page.getByLabel('First name:', { exact: true }).fill('Automation');
    await page.getByLabel('Last name:', { exact: true }).fill('User');
    await page.getByLabel('Email:', { exact: true }).fill('not-an-email');
    await page.getByLabel('Password:', { exact: true }).fill('Reg@12345');
    await page.getByLabel('Confirm password:', { exact: true }).fill('Reg@12345');
    await expect(page.getByLabel('Email:', { exact: true })).toHaveValue('not-an-email');

    await page.getByRole('button', { name: 'Register', exact: true }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByText('Wrong email', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
  });
});
