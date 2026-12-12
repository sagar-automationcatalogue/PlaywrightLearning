// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_001 - Register with valid required details', () => {
  test('DEMO_REG_TC_001 Register with valid required details', async ({ page }) => {
    const timestamp = Date.now();
    const email = `demo-reg-001-${timestamp}@example.com`;
    const password = `Reg@${timestamp}`;

    await test.step('Open registration and enter unique valid required details', async () => {
      await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
      await expect(page.getByRole('heading', { name: 'Register', exact: true })).toBeVisible();

      await page.getByLabel('First name:', { exact: true }).fill('Automation');
      await page.getByLabel('Last name:', { exact: true }).fill('User');
      await page.getByLabel('Email:', { exact: true }).fill(email);
      await page.getByLabel('Password:', { exact: true }).fill(password);
      await page.getByLabel('Confirm password:', { exact: true }).fill(password);

      await expect(page.getByLabel('Email:', { exact: true })).toHaveValue(email);
      await expect(page.getByLabel('Password:', { exact: true })).toHaveValue(password);
      await expect(page.getByLabel('Confirm password:', { exact: true })).toHaveValue(password);
    });

    await test.step('Submit registration and verify successful account state', async () => {
      await page.getByRole('button', { name: 'Register', exact: true }).click();
      await expect(page).toHaveURL(/\/registerresult\/1$/);
      await expect(page.getByText('Your registration completed', { exact: true })).toBeVisible();
    });

    await test.step('Verify login with the newly registered credentials', async () => {
      await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.loginURL));
      await page.getByLabel('Email:', { exact: true }).fill(email);
      await page.getByLabel('Password:', { exact: true }).fill(password);
      await page.getByRole('button', { name: 'Log in', exact: true }).click();

      await expect(page.getByRole('link', { name: email, exact: true })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible();
      await page.getByRole('link', { name: 'Log out', exact: true }).click();
    });
  });
});
