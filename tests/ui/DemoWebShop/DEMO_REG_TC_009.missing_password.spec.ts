// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_009 - Missing password', () => {
  test('DEMO_REG_TC_009 Missing password', async ({ page }) => {
    const timestamp = Date.now();

    await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
    await page.getByLabel('First name:', { exact: true }).fill('Automation');
    await page.getByLabel('Last name:', { exact: true }).fill('User');
    await page.getByLabel('Email:', { exact: true }).fill(`demo-reg-009-${timestamp}@example.com`);
    await expect(page.getByLabel('Password:', { exact: true })).toBeEmpty();
    await expect(page.getByLabel('Confirm password:', { exact: true })).toBeEmpty();

    await page.getByRole('button', { name: 'Register', exact: true }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(page.getByText('Password is required.', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
  });
});
