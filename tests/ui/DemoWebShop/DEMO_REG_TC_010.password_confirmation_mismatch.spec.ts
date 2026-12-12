// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_010 - Password and confirmation mismatch', () => {
  test('DEMO_REG_TC_010 Password and confirmation mismatch', async ({ page }) => {
    const timestamp = Date.now();

    await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
    await page.getByLabel('First name:', { exact: true }).fill('Automation');
    await page.getByLabel('Last name:', { exact: true }).fill('User');
    await page.getByLabel('Email:', { exact: true }).fill(`demo-reg-010-${timestamp}@example.com`);
    await page.getByLabel('Password:', { exact: true }).fill('Reg@12345');
    await page.getByLabel('Confirm password:', { exact: true }).fill('Different@12345');

    await expect(page.getByLabel('Password:', { exact: true })).toHaveValue('Reg@12345');
    await expect(page.getByLabel('Confirm password:', { exact: true })).toHaveValue('Different@12345');
    await page.getByRole('button', { name: 'Register', exact: true }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByText('The password and confirmation password do not match.', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
  });
});
