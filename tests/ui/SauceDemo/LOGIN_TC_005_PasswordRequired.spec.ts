// spec: specs/test_plan_20261212_005200.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { TC_01_LoginMatrix } from '../../../test-data/sauceDemo';
import { Constants } from '../../../src/constants/constants';
import { sauceDemoBaseURL } from '../../../src/config/EnvironmentConfig';
import { SauceDemo_LoginPage } from '../../../src/pages/SauceDemo_LoginPage';
import { PlaywrightUtils } from '../../../src/utils/PlaywrightUtils';

test.describe('SauceDemo Login', () => {
  test('@negative LOGIN_TC_005 - Validate password is required', async ({ page }) => {
    const loginPage = new SauceDemo_LoginPage(page);

    await PlaywrightUtils.navigateToURL(page, sauceDemoBaseURL);
    await loginPage.verifyLoginFormUsable();

    await test.step('Submit username without password', async () => {
      await loginPage.submitWithoutPasswordAndVerify(
        TC_01_LoginMatrix.standardUsername,
        Constants.emptyValue,
        Constants.SauceDemo.errors.passwordRequired
      );
    });

    await test.step('Verify login remains visible', async () => {
      await expect(page).toHaveURL(sauceDemoBaseURL);
    });
  });
});
