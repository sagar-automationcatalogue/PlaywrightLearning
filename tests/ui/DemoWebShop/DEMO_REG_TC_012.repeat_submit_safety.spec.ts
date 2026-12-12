// spec: specs/test_plan_20261212-0157.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL, joinBaseURL } from '../../../src/config/EnvironmentConfig';
import { URLConfig } from '../../../src/config/URLConfig';

test.describe('DEMO_REG_TC_012 - Navigation and repeat-submit safety', () => {
  test('DEMO_REG_TC_012 Navigation and repeat-submit safety', async ({ page }) => {
    const timestamp = Date.now();
    const email = `demo-reg-012-${timestamp}@example.com`;
    const password = `Reg@${timestamp}`;

    await test.step('Complete one valid registration', async () => {
      await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
      await page.getByLabel('First name:', { exact: true }).fill('Automation');
      await page.getByLabel('Last name:', { exact: true }).fill('User');
      await page.getByLabel('Email:', { exact: true }).fill(email);
      await page.getByLabel('Password:', { exact: true }).fill(password);
      await page.getByLabel('Confirm password:', { exact: true }).fill(password);
      await page.getByRole('button', { name: 'Register', exact: true }).click();

      await expect(page).toHaveURL(/\/registerresult\/1$/);
      await expect(page.getByText('Your registration completed', { exact: true })).toBeVisible();
    });

    await test.step('Return to registration and repeat with the same email', async () => {
      await page.goto(joinBaseURL(demoWebShopBaseURL, URLConfig.UI.DemoWebShop.registerURL));
      await page.getByLabel('First name:', { exact: true }).fill('Automation');
      await page.getByLabel('Last name:', { exact: true }).fill('User');
      await page.getByLabel('Email:', { exact: true }).fill(email);
      await page.getByLabel('Password:', { exact: true }).fill(password);
      await page.getByLabel('Confirm password:', { exact: true }).fill(password);
      await page.getByRole('button', { name: 'Register', exact: true }).click();

      await expect(page).toHaveURL(/\/register$/);
      await expect(page.getByText('The specified email already exists', { exact: true })).toBeVisible();
    });
  });
});
