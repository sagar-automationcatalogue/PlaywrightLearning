// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_004 - Missing first name', () => {
  test('DEMO_REG_TC_004 Missing first name', async ({ page }) => {
    const timestamp = Date.now();

    await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
    await page.getByLabel('Last name:', { exact: true }).fill('User');
    await page.getByLabel('Email:', { exact: true }).fill(`demo-reg-004-${timestamp}@example.com`);
    await page.getByLabel('Password:', { exact: true }).fill(`Reg@${timestamp}`);
    await page.getByLabel('Confirm password:', { exact: true }).fill(`Reg@${timestamp}`);
    await expect(page.getByLabel('First name:', { exact: true })).toBeEmpty();

    await page.getByRole('button', { name: 'Register', exact: true }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByText('First name is required.', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
  });
});
