# SauceDemo Login - Positive and Negative Test Plan

## Application Overview

SauceDemo (Swag Labs) is a public demonstration application. The login form is at `L = https://www.saucedemo.com/`; successful authentication opens `I = https://www.saucedemo.com/inventory.html` with the Products title. This plan covers login and the minimum session/access-control dependencies needed to verify it. No formal requirements or acceptance criteria were supplied.

## Test Objectives

- Verify supported demo-account authentication, keyboard interaction, validation, recovery, logout, and denial of protected access.
- Exercise empty, one-character, whitespace, case, representative long, locked-account, and harmless security-oriented input partitions without inventing credential limits.
- Provide independent manual cases and verified/proposed Playwright mappings for future automation.

## Scope

Login form, publicly displayed demo users, authentication result and error states, password input semantics, keyboard access, login recovery, session refresh, logout, and access to Products before or after authentication.

## Out of Scope

Catalog, cart, checkout, registration, password reset, load/performance benchmarking, full penetration testing, brute force, production credentials, and non-login faults of demo personas. A few harmless input samples are not a security certification.

## Assumptions and Dependencies

- Each case starts in a new isolated browser context with no SauceDemo cookies, storage, autofill, active session, or navigation history, unless its own steps establish a different state. Open L as directed; destroy the context after the case. Only the demo data printed on the site and fabricated inputs are used.
- `Observed` means the relevant behavior was directly seen during exploratory browser interaction; it is not a claim that the entire independently specified case was formally executed or passed. `Proposed` means it still needs verification. No expectation is attributed to an unavailable requirement.
- Exact errors and behavior below describe the current demo, not an approved business contract. Confirm case sensitivity, whitespace, limits, retries, session and accessibility policy before adopting them as requirements.
- Allow up to 20 seconds for the expected page or validation state; this is a test wait aligned with the repository expectation timeout, not a performance SLA. The demo can change independently of this plan.
- Severity describes potential impact if a case fails, not an established defect. The screen-reader case requires a separately provisioned NVDA and Chromium setup.

## Application Exploration Summary

Explored in Chromium on 10 December 2026 using the public site. Requirement reference for every observation is N/A.

| ID | Page / action | Observed behavior | Potential impact | Status |
|---|---|---|---|---|
| OBS-01 | L: inspect form and demo data | Login form has accessible Username and Password textboxes, Login button, public users and shared demo password; Password has `type=password`; no HTML min/max length was declared. | Test-data availability, input semantics, unknown bounds. | Observed |
| OBS-02 | L: authenticate each nonlocked displayed persona | `standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user` each reached I with Products visible. | All displayed positive login partitions can be checked; unrelated persona behavior is not covered. | Observed |
| OBS-03 | L: submit blank fields, then a username without a password | Both blank produced E-U; a populated username with an empty password produced E-P. Blank username with a populated password also produced E-U. | Validation order and exact messaging. | Observed |
| OBS-04 | L: submit mismatched and locked credentials | Mismatches returned E-C. Correct credentials for `locked_out_user` returned E-L; the locked user with a wrong password returned E-C. | Access denial and validation precedence. | Observed |
| OBS-05 | L: vary case and spaces; test one-character and 256-character inputs | The sampled uppercase, whitespace-only, padded, one-character and long invalid values were rejected with E-C. The 256-character samples remained in their input fields. | Unexpected normalization or length assumptions can break regression. | Observed |
| OBS-06 | L: dismiss an error, correct the password, use Tab/Enter | Dismiss removed the alert while retaining entries; corrected credentials succeeded. Tab moved Username to Password to Login, and Enter submitted both from Password and the focused button. | Recovery and keyboard accessibility. | Observed |
| OBS-07 | I: refresh and directly revisit while authenticated | Products remained visible, but the main document request returned HTTP 404 on both refresh and direct navigation. | Monitoring, caching or clients may treat the visible page as a failure; see PD-01. | Observed |
| OBS-08 | I: log out, use Back and open I unauthenticated | Login reappeared with E-A and Products did not reappear; a later standard login succeeded. | Session termination and route protection. | Observed |
| OBS-09 | L: submit a wrong password three times, then correct it | Each sampled attempt produced E-C; the subsequent correct password reached I. This does not establish any retry or rate-limit policy. | Recovery without inferring lockout thresholds. | Observed |
| OBS-10 | L: submit SQL-like and script-like fabricated usernames | Both samples produced E-C; the script marker remained unexecuted in this one UI context. | Basic regression signal only, not a security assessment. | Observed |

## Test Environment

- Target: public `https://www.saucedemo.com/`, Windows, Chromium via the existing Playwright setup; browser/version and date should be recorded on each formal run.
- Repository configuration uses Chromium, one worker, and a 20-second assertion timeout. Network access and site availability are required.
- Screen-reader announcement is not verified in this environment; use a documented NVDA/Chromium combination for LOGIN_TC_035.

## Test Data

Only the demo password shown on L is used: `secret_sauce`. Valid demo users: `standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`; locked demo user: `locked_out_user`. Fabricated invalid values are `unknown_user` and `wrong_password`. A space in this plan means ASCII U+0020. For the long-input cases use exactly 256 copies of the stated character; 256 is a sample, not a claimed limit.

| Alias | Exact observed text |
|---|---|
| E-U | `Epic sadface: Username is required` |
| E-P | `Epic sadface: Password is required` |
| E-C | `Epic sadface: Username and password do not match any user in this service` |
| E-L | `Epic sadface: Sorry, this user has been locked out.` |
| E-A | `Epic sadface: You can only access '/inventory.html' when you are logged in.` |

For failed form submissions, the observed route remains L and Products is not shown. For successful logins, the expected observed route is I with Products visible. Replace these observation-based baselines if approved requirements differ.

## Test Coverage Summary

| Measure | Count |
|---|---:|
| Total | 37 |
| Positive / negative | 12 / 25 |
| Boundary / smoke / regression | 9 / 7 / 37 |
| UI / security-related / accessibility | 4 / 12 / 4 |
| P0 / P1 / P2 / P3 | 6 / 17 / 14 / 0 |
| Fully automatable / partially automatable / manual-only | 36 / 1 / 0 |
| Observed / requirement-based / proposed | 36 / 0 / 1 |
| Potential defects / requirement gaps | 1 / 7 |

Positive/negative are primary case classifications; boundary, smoke, regression, UI, security and accessibility counts are determined by their corresponding tags. Categories and tags overlap. Cases, not individual exploratory attempts, are counted.

## Test Scenarios

### 1. Positive login and recovery scenarios

**Seed:** `tests\seed.spec.ts`

#### 1.1. LOGIN_TC_001 - Authenticate the standard account with Login

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the primary successful login journey. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, smoke, end-to-end |
| Test Design Technique | Equivalence partitioning; state transition |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @smoke @sanity @regression @positive @e2e |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated browser context; demo site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Username, Password and Login are visible; no login error appears. |
| 2 | Enter the test credentials and click Login. | Within the test wait, I displays Products; the URL contains no credentials. |

##### Postconditions
- Authenticated on Products; log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in Playwright `page` (existing).
- Assertions: login form, I URL, Products visibility, no credentials in URL.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L in a fresh unauthenticated context.
    - expect: Username, Password and Login are visible; no error is shown.
  2. Enter standard_user and secret_sauce, then click Login.
    - expect: I displays Products within the test wait; the URL contains no credentials.

#### 1.2. LOGIN_TC_002 - Authenticate the problem demo account

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify that the displayed problem persona can sign in. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive functional |
| Test Design Technique | Equivalence partitioning |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `problem_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Enter the test credentials and click Login. | I displays Products within the test wait. |

##### Postconditions
- Log out and discard the context; other persona behavior is out of scope.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: I URL and Products visibility.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit problem_user and secret_sauce with Login.
    - expect: I displays Products.

#### 1.3. LOGIN_TC_003 - Authenticate the performance demo account

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the displayed performance persona can sign in. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive functional |
| Test Design Technique | Equivalence partitioning |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `performance_glitch_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Enter the credentials and click Login; allow the 20-second test wait. | I displays Products. The wait is not a performance SLA. |

##### Postconditions
- Log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: I URL and Products within the test wait.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit performance_glitch_user and secret_sauce with Login.
    - expect: I displays Products within the 20-second test wait; this is not a performance SLA.

#### 1.4. LOGIN_TC_004 - Authenticate the error demo account

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify that the displayed error persona can sign in. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive functional |
| Test Design Technique | Equivalence partitioning |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `error_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Enter the test credentials and click Login. | I displays Products within the test wait. |

##### Postconditions
- Log out and discard the context; other persona behavior is out of scope.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: I URL and Products visibility.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit error_user and secret_sauce with Login.
    - expect: I displays Products.

#### 1.5. LOGIN_TC_005 - Authenticate the visual demo account

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify that the displayed visual persona can sign in. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive functional |
| Test Design Technique | Equivalence partitioning |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `visual_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Enter the test credentials and click Login. | I displays Products within the test wait. |

##### Postconditions
- Log out and discard the context; catalog appearance is out of scope.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: I URL and Products visibility.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit visual_user and secret_sauce with Login.
    - expect: I displays Products.

#### 1.6. LOGIN_TC_006 - Navigate and submit the login form by keyboard

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify useful keyboard focus order and button activation. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, accessibility |
| Test Design Technique | State transition; keyboard navigation |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive @accessibility |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context and a clean login form with no error.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L, focus Username and enter the username. | Username is focused and contains the test value. |
| 2 | Press Tab, enter the password, then press Tab again. | Focus moves to Password and then Login. |
| 3 | Press Enter while Login is focused. | I displays Products. |

##### Postconditions
- Log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_InventoryPage` (existing); keyboard-specific login helpers are proposed.
- Reusable Methods: `verifyInventoryLoaded`, `logout` (existing); use Playwright keyboard/focus assertions for the remaining actions.
- Fixtures: built-in `page` (existing); Assertions: focused control after each Tab and I/Products.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L, focus Username and enter standard_user.
    - expect: Username has focus and contains standard_user.
  2. Press Tab, enter secret_sauce and press Tab again.
    - expect: Focus moves to Password, then Login.
  3. Press Enter on the focused Login button.
    - expect: I displays Products.

#### 1.7. LOGIN_TC_007 - Submit from the password field with Enter

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify native form submission from Password. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, accessibility |
| Test Design Technique | State transition |
| Priority | P2 |
| Potential Failure Severity | Major |
| Tags | @regression @positive @accessibility |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter both credentials. | Password retains keyboard focus. |
| 2 | Press Enter in Password. | I displays Products without a mouse click. |

##### Postconditions
- Log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_InventoryPage` (existing); password-Enter interaction is proposed.
- Reusable Methods: `verifyInventoryLoaded`, `logout` (existing); use Playwright keyboard for submission.
- Fixtures: built-in `page` (existing); Assertions: focus and I/Products.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and enter standard_user and secret_sauce, leaving Password focused.
    - expect: Password is focused.
  2. Press Enter.
    - expect: I displays Products without clicking Login.

#### 1.8. LOGIN_TC_008 - Dismiss a login error without clearing entries

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify error dismissal preserves the entered values. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, UI |
| Test Design Technique | State transition; error recovery |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @positive @ui |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `wrong_password` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and submit the test credentials. | L shows E-C. |
| 2 | Activate Dismiss error. | Alert disappears; both entered values remain unchanged and the form remains usable. |

##### Postconditions
- No authenticated session; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify`, `dismissLoginError` (existing); retained-value assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C hidden and both input values retained.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and submit standard_user with wrong_password.
    - expect: L shows E-C.
  2. Activate Dismiss error.
    - expect: The alert disappears and both entered values remain unchanged.

#### 1.9. LOGIN_TC_009 - Recover from an incorrect password without reload

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the user can correct a failed login in place. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive recovery |
| Test Design Technique | State transition |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Initial password | `wrong_password` |
| Corrected password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and submit the initial credentials. | L displays E-C. |
| 2 | Dismiss the error, replace the password with the corrected value and press Enter in Password without reloading. | I displays Products. |

##### Postconditions
- Log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify`, `dismissLoginError`, `verifyInventoryLoaded`, `logout` (existing); Enter-based correction is proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C, then I/Products.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and submit standard_user with wrong_password.
    - expect: L displays E-C.
  2. Dismiss the error, replace the password with secret_sauce and press Enter without reloading.
    - expect: I displays Products.

#### 1.10. LOGIN_TC_010 - Retain the authenticated UI after refresh

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the observed authenticated session state survives a refresh. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive session management |
| Test Design Technique | State transition |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @positive |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and sign in with the test credentials. | I displays Products. |
| 2 | Refresh I. | I still displays Products without a login prompt. HTTP status is investigated separately in PD-01. |

##### Postconditions
- Log out and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing); Playwright page reload is available.
- Fixtures: built-in `page` (existing); Assertions: I and Products before/after refresh.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and sign in as standard_user with secret_sauce.
    - expect: I displays Products.
  2. Refresh I.
    - expect: I continues to display Products without a login prompt; investigate the HTTP response separately under PD-01.

#### 1.11. LOGIN_TC_011 - Log out and sign in again

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify a clean logout followed by successful reauthentication. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, smoke, session management |
| Test Design Technique | State transition; end-to-end |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @smoke @regression @positive @e2e |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and sign in. | I displays Products. |
| 2 | Open the menu and choose Logout. | L and its login form are displayed. |
| 3 | Submit the same credentials again. | I displays Products again. |

##### Postconditions
- Log out again and discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: I, L after logout, I after re-login.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and sign in using standard_user and secret_sauce.
    - expect: I displays Products.
  2. Open the menu and choose Logout.
    - expect: L displays the login form.
  3. Submit the same credentials again.
    - expect: I displays Products again.

#### 1.12. LOGIN_TC_012 - Verify login control names and password semantics

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify accessible control names and password-input masking semantics. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Positive, UI, accessibility |
| Test Design Technique | UI inspection |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @positive @ui @accessibility |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-positive.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Password sample | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and inspect the form's accessible controls. | Textboxes are named Username and Password; the submit button is named Login. |
| 2 | Enter the password sample and inspect the control type. | Password has `type=password`; the control uses password masking semantics. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-positive.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `verifyLoginFormUsable` (existing); accessible-name assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: accessible names, visibility and password type.

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. Open L and inspect accessible form controls.
    - expect: Username and Password textboxes and the Login button have the stated accessible names.
  2. Enter secret_sauce and inspect Password.
    - expect: The input type is password.

### 2. Negative login, boundary and access-control scenarios

**Seed:** `tests\seed.spec.ts`

#### 2.1. LOGIN_TC_013 - Reject submission with both credentials empty

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify empty-field validation and its precedence. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, smoke, boundary, UI |
| Test Design Technique | Decision table; boundary value analysis |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @smoke @sanity @regression @negative @boundary @ui |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | Empty string |
| Password | Empty string |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and leave both fields empty. | Login form is visible with no initial error. |
| 2 | Click Login. | L remains, alert shows exact E-U, and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitEmptyLoginAndVerify` (existing); URL and alert-role assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-U, alert semantics, L and no Products.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and leave Username and Password empty.
    - expect: The login form is visible with no initial error.
  2. Click Login.
    - expect: L remains; an alert shows E-U; Products is absent.

#### 2.2. LOGIN_TC_014 - Reject an empty username with a populated password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the username-required partition independently. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Decision table; boundary value analysis |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | Empty string |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter only the password. | Username is empty and Password is populated. |
| 2 | Click Login. | L remains, E-U is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitPasswordWithoutUsernameAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: empty username, E-U and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter secret_sauce only in Password.
    - expect: Username is empty and Password is populated.
  2. Click Login.
    - expect: L remains, E-U is shown and Products is absent.

#### 2.3. LOGIN_TC_015 - Reject an empty password with a populated username

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the password-required partition independently. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Decision table; boundary value analysis |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | Empty string |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter only the username. | Username is populated and Password is empty. |
| 2 | Click Login. | L remains, E-P is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitWithoutPasswordAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: empty password, E-P and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter standard_user only in Username.
    - expect: Username is populated and Password is empty.
  2. Click Login.
    - expect: L remains, E-P is shown and Products is absent.

#### 2.4. LOGIN_TC_016 - Reject an unknown username with the demo password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify an unknown user cannot authenticate with the public password. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Equivalence partitioning; decision table |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `unknown_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the test credentials. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit unknown_user and secret_sauce.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.5. LOGIN_TC_017 - Reject an incorrect password for a valid user

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify a wrong password cannot authenticate an accepted account. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, smoke, security |
| Test Design Technique | Equivalence partitioning; decision table |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @smoke @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `wrong_password` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the test credentials. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit standard_user and wrong_password.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.6. LOGIN_TC_018 - Reject an invalid username and password together

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the both-invalid credential partition is rejected. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Equivalence partitioning; decision table |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `unknown_user` |
| Password | `wrong_password` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit both invalid values. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit unknown_user and wrong_password.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.7. LOGIN_TC_019 - Reject the locked demo account with its correct password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify that the locked demo persona cannot sign in. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, smoke, access control |
| Test Design Technique | Decision table; state transition |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @smoke @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; the publicly listed locked demo account is available.

##### Test Data
| Field | Value |
|---|---|
| Username | `locked_out_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the locked account and its correct password. | L remains, exact E-L is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitLockedCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-L and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit locked_out_user and secret_sauce.
    - expect: L remains, E-L is shown and Products is absent.

#### 2.8. LOGIN_TC_020 - Check locked-account precedence with a wrong password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify the observed mismatch response for the locked user with a wrong password. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Decision table |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; the locked demo account is available.

##### Test Data
| Field | Value |
|---|---|
| Username | `locked_out_user` |
| Password | `wrong_password` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the locked username with the wrong password. | L remains and E-C, not E-L, is shown; Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitLockedCredentialsAndVerify` with E-C (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit locked_out_user and wrong_password.
    - expect: L remains; E-C rather than E-L is shown; Products is absent.

#### 2.9. LOGIN_TC_021 - Reject an uppercase username variant

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Exercise the observed case-sensitive username partition. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative functional |
| Test Design Technique | Equivalence partitioning; error guessing |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `STANDARD_USER` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the case-variant username and valid password. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. Confirm case policy with the product owner.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit STANDARD_USER and secret_sauce.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.10. LOGIN_TC_022 - Reject an uppercase password variant

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Exercise the observed case-sensitive password partition. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Equivalence partitioning; error guessing |
| Priority | P1 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `SECRET_SAUCE` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L. | Login form is available. |
| 2 | Submit the valid username with the uppercase password. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L in a fresh context.
    - expect: The login form is available.
  2. Submit standard_user and SECRET_SAUCE.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.11. LOGIN_TC_023 - Reject a whitespace-only username

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check the whitespace-only username edge partition. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; equivalence partitioning |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | Exactly 3 ASCII spaces |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter exactly three spaces as Username and the test password. | Username contains three spaces, not an empty string. |
| 2 | Click Login. | L remains and E-C, not E-U, is shown; Products is absent. |

##### Postconditions
- No session created; discard the context. This is observed behavior, not an approved whitespace rule.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); literal-value and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: three spaces, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter exactly three ASCII spaces as Username and secret_sauce as Password.
    - expect: The username contains exactly three spaces.
  2. Click Login.
    - expect: L remains; E-C rather than E-U is shown; Products is absent.

#### 2.12. LOGIN_TC_024 - Reject a whitespace-only password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check the whitespace-only password edge partition. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; equivalence partitioning |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | Exactly 3 ASCII spaces |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the username and exactly three spaces as Password. | Password contains three spaces, not an empty string. |
| 2 | Click Login. | L remains and E-C, not E-P, is shown; Products is absent. |

##### Postconditions
- No session created; discard the context. This is observed behavior, not an approved whitespace rule.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); literal-value and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: three spaces, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter standard_user and exactly three ASCII spaces as Password.
    - expect: The password contains exactly three spaces.
  2. Click Login.
    - expect: L remains; E-C rather than E-P is shown; Products is absent.

#### 2.13. LOGIN_TC_025 - Reject a username padded with spaces

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check observed handling of spaces around a valid username. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; error guessing |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | One ASCII space + `standard_user` + one ASCII space |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the username with one leading and one trailing space and the valid password. | The literal username retains both spaces. |
| 2 | Click Login. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. Confirm trimming policy separately.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); literal-value and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: spaces retained, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter one ASCII space, standard_user, one ASCII space as Username; enter secret_sauce as Password.
    - expect: The literal username retains both spaces.
  2. Click Login.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.14. LOGIN_TC_026 - Reject a password padded with spaces

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check observed handling of spaces around a valid password. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; error guessing |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | One ASCII space + `secret_sauce` + one ASCII space |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the username and password with one leading and one trailing space. | The literal password retains both spaces. |
| 2 | Click Login. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. Confirm whitespace policy separately.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); literal-value and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: spaces retained, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter standard_user; enter one ASCII space, secret_sauce, one ASCII space as Password.
    - expect: The literal password retains both spaces.
  2. Click Login.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.15. LOGIN_TC_027 - Reject a representative long username

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify a long unknown username does not break login. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative robustness |
| Test Design Technique | Error guessing |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | Exactly 256 lowercase `a` characters |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the 256-character username and the valid password. | Username contains exactly 256 characters. |
| 2 | Click Login. | L remains, E-C is shown and the form remains usable; Products is absent. |

##### Postconditions
- No session created; discard the context. The sample is not a documented maximum.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); input-length and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: length 256, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L; enter 256 lowercase a characters as Username and secret_sauce as Password.
    - expect: Username contains exactly 256 characters.
  2. Click Login.
    - expect: L remains, E-C is shown, Products is absent and the form remains usable.

#### 2.16. LOGIN_TC_028 - Reject a representative long password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify a long incorrect password does not break login. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative robustness |
| Test Design Technique | Error guessing |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | Exactly 256 lowercase `x` characters |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the username and 256-character password. | Password contains exactly 256 characters. |
| 2 | Click Login. | L remains, E-C is shown and the form remains usable; Products is absent. |

##### Postconditions
- No session created; discard the context. The sample is not a documented maximum.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); input-length and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: length 256, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L; enter standard_user and 256 lowercase x characters as Password.
    - expect: Password contains exactly 256 characters.
  2. Click Login.
    - expect: L remains, E-C is shown, Products is absent and the form remains usable.

#### 2.17. LOGIN_TC_029 - Reject a harmless SQL-like username sample

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check that one SQL-like fabricated username does not authenticate. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Error guessing |
| Priority | P1 |
| Potential Failure Severity | Critical |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; use only the public demo site.

##### Test Data
| Field | Value |
|---|---|
| Username | `' OR '1'='1` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the literal SQL-like username and demo password. | The username is treated as input text. |
| 2 | Click Login. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. This one sample does not prove SQL-injection resistance.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); input and no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: literal input, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L; enter the literal username ' OR '1'='1 and the password secret_sauce.
    - expect: The username is treated as input text.
  2. Click Login.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.18. LOGIN_TC_030 - Reject a harmless script-like username sample

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check that one script-like input is not executed through the login UI. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, security |
| Test Design Technique | Error guessing |
| Priority | P1 |
| Potential Failure Severity | Critical |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; use only the public demo site. Browser developer tools are available to inspect the marker.

##### Test Data
| Field | Value |
|---|---|
| Username | `<script>window.__qa_marker=1</script>` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and inspect `window.__qa_marker` before entry. | The marker is undefined. |
| 2 | Enter the literal username and demo password; click Login. | L remains, E-C is shown and Products is absent. |
| 3 | Inspect the username and `window.__qa_marker`. | The input retains the literal text and the marker remains undefined. |

##### Postconditions
- No session created; discard the context. This single sample is not an XSS assessment.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); marker/literal-value assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: marker undefined, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and inspect window.__qa_marker.
    - expect: The marker is undefined.
  2. Submit the literal username <script>window.__qa_marker=1</script> and password secret_sauce.
    - expect: L remains, E-C is shown and Products is absent.
  3. Inspect the input and marker again.
    - expect: The literal username remains and window.__qa_marker is undefined.

#### 2.19. LOGIN_TC_031 - Recover after three bounded incorrect attempts

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify three rejected attempts followed by a successful correction. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, recovery, security |
| Test Design Technique | State transition; error guessing |
| Priority | P2 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable. Limit this case to exactly three wrong attempts.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Wrong password | `wrong_password` |
| Correct password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and submit the username and wrong password three times. | After each attempt L remains and E-C is shown; no Products content appears. |
| 2 | Replace the password with the correct password and click Login. | I displays Products. |

##### Postconditions
- Log out and discard the context. Three attempts do not establish or test a rate-limit threshold.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify`, `submitValidCredentials`, `verifyInventoryLoaded`, `logout` (existing).
- Fixtures: built-in `page` (existing); Assertions: E-C after each failure, then I/Products.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and submit standard_user and wrong_password exactly three times.
    - expect: After each attempt L remains with E-C and without Products.
  2. Replace the password with secret_sauce and click Login.
    - expect: I displays Products.

#### 2.20. LOGIN_TC_032 - Deny direct Products access without a session

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify an anonymous browser cannot view protected Products. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, smoke, access control |
| Test Design Technique | State transition |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @smoke @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh browser context with no SauceDemo session, storage or history; do not log in.

##### Test Data
| Field | Value |
|---|---|
| Requested route | I (`https://www.saucedemo.com/inventory.html`) |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Navigate directly to I. | Browser ends at L, displays E-A and does not display Products content. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `verifyProtectedRouteDenied` (existing); direct navigation, URL and no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: L, E-A, no Products.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh unauthenticated context, navigate directly to I.
    - expect: The browser ends at L with E-A and no Products content.

#### 2.21. LOGIN_TC_033 - Deny protected content through Back after logout

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify logout remains effective when navigating browser history. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, smoke, access control, end-to-end |
| Test Design Technique | State transition |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @smoke @regression @negative @security @e2e |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context with empty navigation history; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and sign in. | I displays Products. |
| 2 | Open the menu and choose Logout. | L displays the login form. |
| 3 | Use browser Back. | L displays E-A; protected Products content is not restored. |

##### Postconditions
- No authenticated session; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage`, `SauceDemo_InventoryPage` (existing).
- Reusable Methods: `submitValidCredentials`, `verifyInventoryLoaded`, `logout`, `verifyProtectedRouteDenied` (existing); no-Products assertion is proposed.
- Fixtures: built-in `page` (existing); Assertions: I, L after logout, E-A after Back.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and sign in as standard_user with secret_sauce.
    - expect: I displays Products.
  2. Open the menu and choose Logout.
    - expect: L displays the login form.
  3. Use browser Back.
    - expect: L shows E-A and protected Products content is not restored.

#### 2.22. LOGIN_TC_034 - Deny Products after a failed login

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Verify a failed credential attempt does not create an authenticated session. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, access control |
| Test Design Technique | State transition |
| Priority | P0 |
| Potential Failure Severity | Critical |
| Tags | @regression @negative @security |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `unknown_user` |
| Password | `wrong_password` |
| Protected route | I |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and submit the invalid credentials. | L displays E-C and no Products. |
| 2 | Navigate directly to I. | Browser ends at L with E-A and no Products content. |

##### Postconditions
- No session created; discard the context.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify`, `verifyProtectedRouteDenied` (existing); URL/no-Products assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: E-C, then L/E-A and no Products.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and submit unknown_user and wrong_password.
    - expect: L displays E-C and no Products.
  2. Navigate directly to I.
    - expect: The browser ends at L with E-A and no Products content.

#### 2.23. LOGIN_TC_035 - Announce an empty-form error to a screen-reader user

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Check that the login validation error is conveyed through assistive technology. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, accessibility, UI |
| Test Design Technique | Accessibility; error handling |
| Priority | P2 |
| Potential Failure Severity | Major |
| Tags | @regression @negative @accessibility @ui |
| Automation Feasibility | Partial |
| Verification Status | Proposed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-accessibility.spec.ts` |

##### Preconditions
- Fresh unauthenticated Chromium context; NVDA installed, running with audible speech, and its version/configuration recorded. No prior login error.

##### Test Data
| Field | Value |
|---|---|
| Username | Empty string |
| Password | Empty string |
| Expected announcement | E-U |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | With NVDA active, open L and navigate to Login using the keyboard. | Login is announced with an identifiable name and is operable. |
| 2 | Leave both fields empty and activate Login using Enter. | L shows E-U in an alert and NVDA announces the error text. |

##### Postconditions
- No session created; discard the context and restore the tester's assistive-technology settings.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-accessibility.spec.ts` (proposed; semantic checks only).
- Page Object: `SauceDemo_LoginPage` (existing); screen-reader integration is proposed and not present in the inspected framework.
- Reusable Methods: `submitEmptyLoginAndVerify` (existing); keyboard/alert-role assertions are proposed; speech verification is manual.
- Fixtures: built-in `page` (existing); NVDA setup is a manual dependency.
- Assertions: accessible Login name, E-U alert and audible announcement.

**File:** `tests\ui\SauceDemo\login-accessibility.spec.ts`

**Steps:**
  1. With NVDA active, open L in a fresh context and navigate to Login by keyboard.
    - expect: Login is announced with an identifiable name and is operable.
  2. Leave both fields empty and press Enter on Login.
    - expect: L shows E-U in an alert and NVDA announces the error text.

#### 2.24. LOGIN_TC_036 - Reject a one-character unknown username

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Exercise the smallest nonempty username sample without claiming a minimum limit. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; equivalence partitioning |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `a` (one character) |
| Password | `secret_sauce` |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the one-character username and demo password. | Username contains exactly `a`. |
| 2 | Click Login. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. One character is a sample, not a supported minimum.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); input and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: one character, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter a as Username and secret_sauce as Password.
    - expect: Username contains exactly one character, a.
  2. Click Login.
    - expect: L remains, E-C is shown and Products is absent.

#### 2.25. LOGIN_TC_037 - Reject a one-character incorrect password

| Attribute | Details |
|---|---|
| Module | SauceDemo Login |
| Objective | Exercise the smallest nonempty password sample without claiming a minimum limit. |
| Requirement ID | N/A |
| Acceptance Criteria | N/A |
| Category | Negative, boundary |
| Test Design Technique | Boundary value analysis; equivalence partitioning |
| Priority | P2 |
| Potential Failure Severity | Minor |
| Tags | @regression @negative @boundary |
| Automation Feasibility | Yes |
| Verification Status | Observed |
| Suggested Automation File | Proposed `tests\ui\SauceDemo\login-negative.spec.ts` |

##### Preconditions
- Fresh unauthenticated context; site reachable.

##### Test Data
| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `x` (one character) |

##### Test Steps
| Step No | Test Action | Expected Result |
|---|---|---|
| 1 | Open L and enter the username and one-character password. | Password contains exactly `x`. |
| 2 | Click Login. | L remains, E-C is shown and Products is absent. |

##### Postconditions
- No session created; discard the context. One character is a sample, not a supported minimum.

##### Automation Mapping
- Seed: `tests\seed.spec.ts` (existing); File: `tests\ui\SauceDemo\login-negative.spec.ts` (proposed).
- Page Object: `SauceDemo_LoginPage` (existing).
- Reusable Methods: `submitInvalidCredentialsAndVerify` (existing); input and URL assertions are proposed.
- Fixtures: built-in `page` (existing); Assertions: one character, E-C and L.

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. Open L and enter standard_user as Username and x as Password.
    - expect: Password contains exactly one character, x.
  2. Click Login.
    - expect: L remains, E-C is shown and Products is absent.

## Requirement Traceability Matrix

No requirement or acceptance-criteria IDs were provided. Requirement traceability and full/partial/uncovered requirement counts therefore cannot be established; every case is marked N/A rather than mapped to an invented requirement. Observation-based coverage does not establish contractual coverage.

## Automation Framework Mapping

- Existing seed used for planning: [seed.spec.ts](../tests/seed.spec.ts). Existing login coverage: [TC_01_LoginMatrix.spec.ts](../tests/ui/SauceDemo/TC_01_LoginMatrix.spec.ts) combines empty, invalid, locked, standard, logout and protected-route checks in one test; it is not evidence that these independently specified cases have run.
- Existing page objects: [SauceDemo_LoginPage.ts](../src/pages/SauceDemo_LoginPage.ts) contains `verifyLoginFormUsable`, `submitEmptyLoginAndVerify`, `submitPasswordWithoutUsernameAndVerify`, `submitWithoutPasswordAndVerify`, `submitInvalidCredentialsAndVerify`, `submitLockedCredentialsAndVerify`, `dismissLoginError`, `submitValidCredentials`, and `verifyProtectedRouteDenied`. [SauceDemo_InventoryPage.ts](../src/pages/SauceDemo_InventoryPage.ts) contains `verifyInventoryLoaded` and `logout`.
- Existing data and messages: [sauceDemo.ts](../test-data/sauceDemo.ts) contains standard/locked/invalid data; [constants.ts](../src/constants/constants.ts) contains the SauceDemo error strings. Other persona data and new edge samples are proposed additions, not existing entries.
- Existing configuration: [playwright.config.ts](../playwright.config.ts), [EnvironmentConfig.ts](../src/config/EnvironmentConfig.ts), and [PlaywrightUtils.ts](../src/utils/PlaywrightUtils.ts). The configuration's environment check also references `thinking_baseURL`; ensure required environment variables are configured without exposing their values. `PlaywrightUtils.clearAndFillInput` logs its filled value, so do not use it to enter passwords.
- Fixture: Playwright's built-in `page` is existing. The inspected [test-fixtures.ts](../src/fixtures/test-fixtures.ts) defines a DemoWebShop fixture, not a SauceDemo fixture. Any SauceDemo-specific fixture or extra helper is proposed, not implemented.
- Proposed files only: `tests\ui\SauceDemo\login-positive.spec.ts`, `tests\ui\SauceDemo\login-negative.spec.ts`, and `tests\ui\SauceDemo\login-accessibility.spec.ts`. The latter can check semantics; actual screen-reader speech requires manual verification. No automation scripts are created by this plan.

## Potential Defects and Observations

### PD-01 - Authenticated Products document returns HTTP 404 while rendering

- Status: potential defect, not confirmed; requirement reference: N/A; potential severity: Minor pending impact assessment.
- Reproduction: (1) Open L and sign in with `standard_user` / `secret_sauce`; verify I and Products. (2) Refresh I while observing the main-document network request. (3) Navigate directly to I in the same authenticated context and inspect its main-document response again.
- Proposed expected behavior: an authenticated, successfully rendered Products document normally returns a successful HTTP response; confirm the hosting contract before treating this as a requirement.
- Actual observed behavior: both GET requests for I returned HTTP 404 while the browser still displayed I and Products. On 10 December 2026 the browser network tool reported request 21 on refresh and request 1 on subsequent direct navigation as 404. See OBS-07.
- Potential impact: response-status monitoring, intermediaries or clients can regard the visibly rendered page as missing; user-facing UI remained available in this exploration.

### Requirement gaps and unexplored areas

- G-01: No formal requirements, acceptance criteria or approved error-message contract were supplied.
- G-02: Supported minimum/maximum lengths, allowed characters and Unicode handling are unspecified; 1 and 256 are only samples.
- G-03: Intended username case/whitespace and password whitespace rules are unspecified; observed behavior is not an approved rule.
- G-04: Retry, rate-limiting, lockout and account-enumeration policies are unspecified; three failures do not establish a policy.
- G-05: Session expiry, concurrent-session behavior, logout guarantees and successful document-status contract need clarification.
- G-06: Accessibility standard, supported assistive technology and browser combinations are unspecified; actual NVDA speech was not explored.
- G-07: Performance SLA and supported browser/device matrix are unspecified; only Chromium was explored.

## Risks and Limitations

- The public demo, credentials, messages and account behavior may change; rerun cases in isolated contexts and report actual environment details.
- Only one browser and a small set of non-destructive input samples were explored. Security tags indicate focused regression checks, not penetration testing or proof of resistance.
- Long-input exploration used synthetic input events; the proposed manual cases should also be checked with normal typing or paste. No unsupported length limit is inferred.
- Network failures, offline/interrupted authentication, session timeout, cross-browser behavior and actual assistive-technology announcements were not explored; add cases only after policies and safe test environments are clarified.
- A 20-second assertion wait is an execution limit, not a product response-time requirement. The nonstandard demo personas may exhibit unrelated behavior outside login.

## Recommendations

1. Confirm G-01 through G-07 with the owner, then update observation-based expectations and establish requirement-to-case traceability.
2. Investigate PD-01 with the site owner and hosting/network diagnostics before filing a confirmed defect.
3. Prioritize P0 cases, keep each future automated test independent, and reuse only the verified page-object methods and built-in fixture noted above.
4. Provision the agreed screen-reader/browser matrix and execute LOGIN_TC_035 manually; consider broader accessibility testing under an agreed standard.
5. Keep real credentials out of test data, console output and reports; no framework files, scripts, commits or pushes are part of this plan.
