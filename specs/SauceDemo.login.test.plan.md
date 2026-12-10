# Sauce Demo Login: Positive and Negative Test Cases

## Application Overview

**Scope:** Manual test cases for the login form, its validation and recovery behavior, and access to the products page before and after logout. The test data below is publicly displayed by the demo site; do not use real credentials.

**Starting state for every case:** Start a new private/incognito browser context with no prior Sauce Demo cookies, local or session storage, autofill, active login, or navigation history. Open `https://www.saucedemo.com/` unless the case says to open a different URL. Run each case independently and discard the context afterwards. A fresh history matters because a previous protected-page redirect can leave an error in the current history entry.

**Test data:** The common demo password is `secret_sauce`. `standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user` can authenticate; `locked_out_user` is deliberately locked. Use `wrong_password` for an invalid password and `unknown_user` for an invalid username. The nonstandard accounts may deliberately exhibit issues outside authentication; this plan asserts only login outcomes. The performance account is deliberately slow: allow up to 20 seconds for navigation, which is a test wait rather than a performance SLA. Allow up to 20 seconds for expected validation messages as well.

**Observed error messages:**
- E-USER: `Epic sadface: Username is required`
- E-PASS: `Epic sadface: Password is required`
- E-CREDENTIALS: `Epic sadface: Username and password do not match any user in this service`
- E-LOCKED: `Epic sadface: Sorry, this user has been locked out.`
- E-PROTECTED: `Epic sadface: You can only access '/inventory.html' when you are logged in.`

**Pass/fail:** A case passes only when every stated expected result occurs. Fail it for a missing or incorrect message, unexpected navigation, authenticated products appearing without authorization, a positive login failing, or any other unmet expectation. On failed logins, the expected URL is exactly `https://www.saucedemo.com/`; on successful logins it is `https://www.saucedemo.com/inventory.html`, without credentials in the address bar.

**Baseline notes:** These expectations reflect exploratory testing in Chromium on 10 December 2026, not an independent security certification. The current demo treats spaces as nonempty, does not trim credentials, and returns E-CREDENTIALS for whitespace-only input; confirm any different product requirement separately. The 256-character cases are representative long inputs, not claims about a documented maximum. Three rejected attempts do not establish the presence or absence of a rate-limiting policy.

**Automation note:** The `File` paths below are suggested future Playwright test files; this plan does not create automated tests.

## Test Scenarios

### 1. Positive login and recovery

**Seed:** `tests\seed.spec.ts`

#### 1.1. POS-01: Sign in with the standard account using Login

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The Username and Password fields and Login button are visible; no error is shown.
  2. Enter `standard_user` in Username and `secret_sauce` in Password, then click Login.
    - expect: Within 20 seconds the URL is `https://www.saucedemo.com/inventory.html` and the Products page is visible.
    - expect: No login error is visible and the address bar contains no credentials.

#### 1.2. POS-02: Sign in with the problem demo account

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `problem_user` and `secret_sauce`, then click Login.
    - expect: Within 20 seconds the browser reaches `/inventory.html` and displays Products.
    - expect: Authentication succeeds; unrelated intentional catalog defects are outside this case.

#### 1.3. POS-03: Sign in with the deliberately slow performance account

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `performance_glitch_user` and `secret_sauce`, click Login, and wait up to 20 seconds.
    - expect: The browser reaches `/inventory.html` and displays Products; a noticeable delay is acceptable.
    - expect: The 20-second test wait is not a performance requirement.

#### 1.4. POS-04: Sign in with the error demo account

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `error_user` and `secret_sauce`, then click Login.
    - expect: Within 20 seconds the browser reaches `/inventory.html` and displays Products.
    - expect: This case does not assert unrelated intentional application defects.

#### 1.5. POS-05: Sign in with the visual demo account

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `visual_user` and `secret_sauce`, then click Login.
    - expect: Within 20 seconds the browser reaches `/inventory.html` and displays Products.
    - expect: This case does not assert unrelated intentional visual defects.

#### 1.6. POS-06: Navigate the clean login form with Tab and submit with Enter

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page and confirm that no error is present.
    - expect: The Username, Password, and Login controls are available.
  2. Focus Username, type `standard_user`, press Tab, type `secret_sauce`, and press Tab again.
    - expect: Focus moves from Username to Password and then to Login.
  3. Press Enter while Login is focused.
    - expect: The browser reaches `/inventory.html` and displays Products.

#### 1.7. POS-07: Submit valid credentials with Enter in the password field

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `secret_sauce`; while focus remains in Password, press Enter.
    - expect: The form submits and the browser reaches `/inventory.html` with Products visible.

#### 1.8. POS-08: Mask the entered password

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` in Username and type `secret_sauce` in Password; inspect the password field itself.
    - expect: The entered password is masked rather than displayed as plaintext in the field.
    - expect: The field has password input type; the separately advertised demo password below the form is not the field value.
  3. Click Login.
    - expect: The masked password is accepted and Products appears at `/inventory.html`.

#### 1.9. POS-09: Correct an invalid password without reloading

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `wrong_password`, then click Login.
    - expect: The browser remains on the login page and shows E-CREDENTIALS.
  3. Replace only the password with `secret_sauce` and click Login without refreshing or dismissing the error.
    - expect: The browser reaches `/inventory.html`, Products is visible, and the previous login error is no longer visible.

#### 1.10. POS-10: Dismiss a login error without clearing the entries

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `wrong_password`, then click Login.
    - expect: E-CREDENTIALS and its Dismiss error button are shown.
  3. Click Dismiss error.
    - expect: The error disappears and the browser stays on the login page.
    - expect: Username still contains `standard_user` and the password field remains populated and masked.

#### 1.11. POS-11: Preserve the authenticated session on page refresh

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page and sign in with `standard_user` and `secret_sauce`.
    - expect: Products is visible at `/inventory.html`.
  2. Refresh the Products page.
    - expect: The URL remains `/inventory.html`, Products is visible, and the login form is not shown.

#### 1.12. POS-12: Log out and sign in again

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page and sign in with `standard_user` and `secret_sauce`.
    - expect: Products is visible at `/inventory.html`.
  2. Open the menu and select Logout.
    - expect: The browser returns to `https://www.saucedemo.com/`; Username and Password are empty.
  3. Enter `standard_user` and `secret_sauce` again, then click Login.
    - expect: The browser returns to `/inventory.html` and Products is visible.

#### 1.13. POS-13: Recover through successive validation errors

**File:** `tests\ui\SauceDemo\login-positive.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page and click Login with both fields empty.
    - expect: The page shows E-USER.
  2. Enter `standard_user` but leave Password empty, then click Login.
    - expect: E-USER is replaced by E-PASS.
  3. Enter `wrong_password` and click Login.
    - expect: E-PASS is replaced by E-CREDENTIALS.
  4. Replace the password with `secret_sauce` and click Login.
    - expect: The browser reaches `/inventory.html` and Products is visible without a stale login error.

### 2. Negative login, validation, and authorization

**Seed:** `tests\seed.spec.ts`

#### 2.1. NEG-01: Reject submission with both fields empty

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: Username and Password are empty.
  2. Click Login without entering either field.
    - expect: The browser remains at `https://www.saucedemo.com/`, shows E-USER, and does not display Products.
    - expect: Username validation takes precedence over the empty password.

#### 2.2. NEG-02: Reject a missing username

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Leave Username empty, enter `secret_sauce` in Password, and click Login.
    - expect: The browser remains on the login page, shows E-USER, and does not display Products.

#### 2.3. NEG-03: Reject a missing password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user`, leave Password empty, and click Login.
    - expect: The browser remains on the login page, shows E-PASS, and does not display Products.

#### 2.4. NEG-04: Reject an unknown username with the valid demo password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `unknown_user` and `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.

#### 2.5. NEG-05: Reject a valid username with an incorrect password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `wrong_password`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.

#### 2.6. NEG-06: Reject an invalid username and password together

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `unknown_user` and `wrong_password`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.

#### 2.7. NEG-07: Reject the locked account with its correct password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `locked_out_user` and `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-LOCKED, and does not display Products.

#### 2.8. NEG-08: Reject the locked account with an incorrect password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `locked_out_user` and `wrong_password`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS rather than E-LOCKED, and does not display Products.

#### 2.9. NEG-09: Reject a username with different letter case

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `Standard_User` and `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.

#### 2.10. NEG-10: Reject a password with different letter case

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `Secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.

#### 2.11. NEG-11: Reject a username containing only spaces

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter exactly three ASCII spaces in Username and `secret_sauce` in Password, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The current demo treats the spaces as nonempty rather than showing E-USER.

#### 2.12. NEG-12: Reject a password containing only spaces

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` in Username and exactly three ASCII spaces in Password, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The current demo treats the spaces as nonempty rather than showing E-PASS.

#### 2.13. NEG-13: Reject extra spaces around an otherwise valid username

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` with exactly one ASCII space before and after it; enter `secret_sauce` in Password and click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The current demo does not trim the username.

#### 2.14. NEG-14: Reject extra spaces around an otherwise valid password

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` in Username; enter `secret_sauce` with exactly one ASCII space before and after it in Password, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The current demo does not trim the password.

#### 2.15. NEG-15: Reject a long unknown username without breaking the form

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter a username consisting of exactly 256 lowercase `a` characters and password `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The form remains responsive; 256 is a sample length, not an asserted maximum.

#### 2.16. NEG-16: Reject a long incorrect password without breaking the form

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and a password consisting of exactly 256 lowercase `a` characters, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The form remains responsive; 256 is a sample length, not an asserted maximum.

#### 2.17. NEG-17: Treat a SQL-style username as invalid data

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter the literal username `' OR '1'='1` and password `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: The special characters do not bypass authentication.

#### 2.18. NEG-18: Treat script-like username text as data

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter the literal username `<script>alert(1)</script>` and password `secret_sauce`, then click Login.
    - expect: The browser remains on the login page, shows E-CREDENTIALS, and does not display Products.
    - expect: No script alert or other script execution occurs.

#### 2.19. NEG-19: Reject repeated incorrect attempts and permit correction

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page.
    - expect: The login form is ready.
  2. Enter `standard_user` and `wrong_password`, then click Login three times without changing the credentials.
    - expect: After each attempt the browser remains on the login page with E-CREDENTIALS and no Products page.
  3. Replace the password with `secret_sauce` and click Login.
    - expect: The browser reaches `/inventory.html` and displays Products.
    - expect: This observed recovery does not establish a production rate-limiting requirement.

#### 2.20. NEG-20: Block direct access to Products without a session

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context with no login, navigate directly to `https://www.saucedemo.com/inventory.html`.
    - expect: The browser redirects to `https://www.saucedemo.com/`, shows E-PROTECTED, and does not display Products.

#### 2.21. NEG-21: Prevent access through browser Back and a direct URL after logout

**File:** `tests\ui\SauceDemo\login-negative.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page and sign in with `standard_user` and `secret_sauce`.
    - expect: Products is visible at `/inventory.html`.
  2. Open the menu and select Logout.
    - expect: The browser returns to the login page with empty fields.
  3. Press the browser Back button.
    - expect: Products is not accessible; the browser is at the login page with E-PROTECTED.
  4. Navigate directly to `https://www.saucedemo.com/inventory.html`.
    - expect: The browser returns to the login page with E-PROTECTED and Products is not displayed.
