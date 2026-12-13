// spec: specs/test_plan_20261213-0053-SCRUM-6.md
// seed: tests/seed.spec.ts
// SCRUM-6 / AC-03 / PIM_TC_003 - Employee name auto-suggestion
import { test } from '@playwright/test';
import { TC_02_EmployeeSearch } from '../../../test-data/orangeHRM';
import { orangeHRMBaseURL } from '../../../src/config/EnvironmentConfig';
import { PlaywrightUtils } from '../../../src/utils/PlaywrightUtils';
import { OrangeHRM_LoginPage } from '../../../src/pages/OrangeHRM_LoginPage';
import { OrangeHRM_HomePage } from '../../../src/pages/OrangeHRM_HomePage';
import { OrangeHRM_EmployeeManagement } from '../../../src/pages/OrangeHRM_EmployeeManagement';

test.describe('SCRUM-6 PIM employee search', () => {
  test('@regression @positive @ui PIM_TC_003 - Employee name auto-suggestion', async ({ page }) => {
    await PlaywrightUtils.navigateToURL(page, orangeHRMBaseURL);

    const loginPage = new OrangeHRM_LoginPage(page);
    await loginPage.openLoginPage();
    await loginPage.loginWithCredentials(
      TC_02_EmployeeSearch.adminUsername,
      TC_02_EmployeeSearch.adminPassword
    );

    const homePage = new OrangeHRM_HomePage(page);
    await homePage.verifyDashboardLoaded();

    const employeeManagementPage = new OrangeHRM_EmployeeManagement(page);
    await employeeManagementPage.openModernEmployeeList();
    await employeeManagementPage.verifyModernAutoSuggestion(
      'Ame',
      'Amelia Brown'
    );
  });
});
