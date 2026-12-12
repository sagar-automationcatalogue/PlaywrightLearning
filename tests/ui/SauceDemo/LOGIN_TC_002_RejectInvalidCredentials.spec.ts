// spec: specs/test_plan_20261212_005200.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { sauceDemoBaseURL } from '../../../src/config/EnvironmentConfig';
import { Constants } from '../../../src/constants/constants';
import { SauceDemo_LoginPage } from '../../../src/pages/SauceDemo_LoginPage';
import { PlaywrightUtils } from '../../../src/utils/PlaywrightUtils';

test.describe('SauceDemo Login', () => {
  test('@negative LOGIN_TC_002 - Reject invalid credentials', async ({ page }) => {
    const loginPage = new SauceDemo_LoginPage(page);

    await PlaywrightUtils.navigateToURL(page, sauceDemoBaseURL);
    await loginPage.verifyLoginFormUsable();

    await test.step('Submit unknown credentials', async () => {
      await loginPage.submitInvalidCredentialsAndVerify(
        'unknown_user',
        'wrong_password',
        Constants.SauceDemo.errors.invalidCredentials
      );
    });

    await test.step('Verify login remains visible', async () => {
      await expect(page).toHaveURL(sauceDemoBaseURL);
    });
  });
});
