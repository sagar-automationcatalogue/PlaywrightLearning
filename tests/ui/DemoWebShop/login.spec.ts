// spec: specs/DemoWebShop.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoWebShopBaseURL } from '../../../src/config/EnvironmentConfig';
import { TC_01_Authentication } from '../../../test-data/demoWebShop';

const validEmail = TC_01_Authentication.email;
const validPassword = TC_01_Authentication.validPassword;
const invalidPassword = TC_01_Authentication.invalidPassword;

test.describe('Login and Logout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(demoWebShopBaseURL);
    await page.getByRole('link', { name: 'Log in', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Welcome, Please Sign In!' })).toBeVisible();
  });

  test('TC_LOGIN_01 Login with valid credentials', async ({ page }) => {
    // Click 'Log in', enter valid email and password, click 'Log in'
    await page.getByLabel('Email:', { exact: true }).fill(validEmail);
    await page.getByLabel('Password:', { exact: true }).fill(validPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();

    await expect(page).toHaveURL(demoWebShopBaseURL);
    await expect(page.getByRole('link', { name: validEmail, exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible();
  });

  test('TC_LOGIN_02 Login with invalid password', async ({ page }) => {
    // Enter valid email and wrong password, click 'Log in'
    await page.getByLabel('Email:', { exact: true }).fill(validEmail);
    await page.getByLabel('Password:', { exact: true }).fill(invalidPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();

    const errors = page.locator('.validation-summary-errors');
    await expect(errors).toContainText('Login was unsuccessful');
    await expect(errors).toContainText('The credentials provided are incorrect');
    await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeHidden();
  });

  test('TC_LOGIN_03 Login with unregistered email', async ({ page }) => {
    // Enter unregistered email and any password, click 'Log in'
    await page.getByLabel('Email:', { exact: true }).fill(`unregistered.${Date.now()}@example.com`);
    await page.getByLabel('Password:', { exact: true }).fill(validPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();

    await expect(page.locator('.validation-summary-errors')).toContainText('No customer account found');
  });

  test('TC_LOGIN_04 Login with empty fields and invalid email format', async ({ page }) => {
    // Click 'Log in' with empty fields
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page.locator('.validation-summary-errors')).toContainText('Login was unsuccessful');

    // Enter email 'abc' and submit
    await page.getByLabel('Email:', { exact: true }).fill('abc');
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
  });

  test('TC_LOGIN_05 Logout', async ({ page }) => {
    // Login with valid credentials then click 'Log out'
    await page.getByLabel('Email:', { exact: true }).fill(validEmail);
    await page.getByLabel('Password:', { exact: true }).fill(validPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible();

    await page.getByRole('link', { name: 'Log out', exact: true }).click();

    await expect(page.getByRole('link', { name: 'Register', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: validEmail, exact: true })).toBeHidden();
  });

  test('TC_LOGIN_06 Forgot password', async ({ page }) => {
    // Click 'Forgot password?', enter registered email, click 'Recover'
    await page.getByRole('link', { name: 'Forgot password?' }).click();
    await expect(page).toHaveURL(/passwordrecovery/);
    await page.getByLabel('Your email address:').fill(validEmail);
    await page.getByRole('button', { name: 'Recover' }).click();
    await expect(page.getByText('Email with instructions has been sent to you.')).toBeVisible();

    // Repeat with unregistered email
    await page.goto(`${demoWebShopBaseURL.replace(/\/$/, '')}/passwordrecovery`);
    await page.getByLabel('Your email address:').fill(`unregistered.${Date.now()}@example.com`);
    await page.getByRole('button', { name: 'Recover' }).click();
    await expect(page.getByText('Email not found.')).toBeVisible();
  });
});
