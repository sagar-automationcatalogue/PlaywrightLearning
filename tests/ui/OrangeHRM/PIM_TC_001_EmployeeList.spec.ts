import { test } from '@playwright/test';
import { TC_02_EmployeeSearch } from '../../../test-data/orangeHRM';
import { orangeHRMBaseURL } from '../../../src/config/EnvironmentConfig';
import { OrangeHRM_LoginPage } from '../../../src/pages/OrangeHRM_LoginPage';
import { OrangeHRM_EmployeeManagement } from '../../../src/pages/OrangeHRM_EmployeeManagement';

// spec: specs/test_plan_20261213-0741-SCRUM-6.md
// seed: tests/seed.spec.ts
// Jira: SCRUM-6 AC-01

test.describe('PIM Employee Information', () => {
    test('@smoke PIM_TC_001 - Display employee list', async ({ page }) => {
        const loginPage = new OrangeHRM_LoginPage(page);
        await loginPage.loginAt(orangeHRMBaseURL, TC_02_EmployeeSearch.adminUsername, TC_02_EmployeeSearch.adminPassword);
        await loginPage.verifyDashboardLoaded();

        const employeeManagementPage = new OrangeHRM_EmployeeManagement(page);
        await employeeManagementPage.openModernEmployeeListFromMenu();
        await employeeManagementPage.verifyModernEmployeeList();
    });
});
