// spec: specs/test_plan_20261212_005200.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { TC_01_LoginMatrix } from '../../../test-data/sauceDemo';
import { sauceDemoBaseURL } from '../../../src/config/EnvironmentConfig';
import { SauceDemo_LoginPage } from '../../../src/pages/SauceDemo_LoginPage';
import { SauceDemo_InventoryPage } from '../../../src/pages/SauceDemo_InventoryPage';
import { PlaywrightUtils } from '../../../src/utils/PlaywrightUtils';

test.describe('SauceDemo Login', () => {
  test('@smoke LOGIN_TC_001 - Authenticate the standard account', async ({ page }) => {
    // Prerequisite: open a fresh unauthenticated login page.
    const loginPage = new SauceDemo_LoginPage(page);
    const inventoryPage = new SauceDemo_InventoryPage(page);

    await PlaywrightUtils.navigateToURL(page, sauceDemoBaseURL);
    await loginPage.verifyLoginFormUsable();

    await test.step('Submit standard credentials', async () => {
      await loginPage.submitValidCredentials(
        TC_01_LoginMatrix.standardUsername,
        TC_01_LoginMatrix.validPassword
      );
    });

    await test.step('Verify Products and inventory are visible', async () => {
      await inventoryPage.verifyInventoryLoaded();
    });
  });
});
