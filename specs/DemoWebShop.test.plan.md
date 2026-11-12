# Demo Web Shop Manual Test Plan

## Application Overview

Manual test cases for https://demowebshop.tricentis.com/ (e-commerce demo): registration, login, search, catalog, cart, checkout, wishlist, newsletter, and non-functional checks. Registered test user credentials are supplied by the team (not stored in this plan); use <VALID_EMAIL>/<VALID_PASSWORD>. All scenarios start from a fresh browser session on the home page.

## Test Scenarios

### 1. Registration

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC_REG_01 Register with valid details

**File:** `tests/ui/DemoWebShop/registration.spec.ts`

**Steps:**
  1. Click 'Register' in header
    - expect: Register page opens
  2. Select gender, enter first name, last name, a unique email, password and matching confirm password (6+ chars)
    - expect: No validation errors
  3. Click 'Register'
    - expect: 'Your registration completed' message shown
    - expect: Header shows the new email

#### 1.2. TC_REG_02 Register with already registered email

**File:** `tests/ui/DemoWebShop/registration.spec.ts`

**Steps:**
  1. Open Register and fill all fields using <VALID_EMAIL>
  2. Click 'Register'
    - expect: Error 'The specified email already exists' is shown
    - expect: No account created

#### 1.3. TC_REG_03 Mandatory field validation

**File:** `tests/ui/DemoWebShop/registration.spec.ts`

**Steps:**
  1. Open Register and click 'Register' with all fields empty
    - expect: Errors shown for First name, Last name, Email, Password, Confirm password

#### 1.4. TC_REG_04 Invalid email format and password rules

**File:** `tests/ui/DemoWebShop/registration.spec.ts`

**Steps:**
  1. Enter email 'abc@' and click Register
    - expect: 'Wrong email' error shown
  2. Enter password of 5 characters
    - expect: Error: password must have at least 6 characters
  3. Enter mismatching confirm password
    - expect: Error: The password and confirmation password do not match

### 2. Login and Logout

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC_LOGIN_01 Login with valid credentials

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Click 'Log in', enter <VALID_EMAIL> and <VALID_PASSWORD>, click 'Log in'
    - expect: Redirected to home page
    - expect: Header shows account email and 'Log out'

#### 2.2. TC_LOGIN_02 Login with invalid password

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Enter valid email and wrong password, click 'Log in'
    - expect: 'Login was unsuccessful' with 'The credentials provided are incorrect' shown
    - expect: User remains logged out

#### 2.3. TC_LOGIN_03 Login with unregistered email

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Enter unregistered email and any password, click 'Log in'
    - expect: 'No customer account found' error shown

#### 2.4. TC_LOGIN_04 Login with empty fields and invalid email format

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Click 'Log in' with empty fields
    - expect: Login unsuccessful error shown
  2. Enter email 'abc' and submit
    - expect: 'Please enter a valid email address' shown

#### 2.5. TC_LOGIN_05 Logout

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Login with valid credentials then click 'Log out'
    - expect: Header shows 'Register' and 'Log in' again
    - expect: Cart link shows guest state

#### 2.6. TC_LOGIN_06 Forgot password

**File:** `tests/ui/DemoWebShop/login.spec.ts`

**Steps:**
  1. Click 'Forgot password?', enter registered email, click 'Recover'
    - expect: Message that email with instructions was sent
  2. Repeat with unregistered email
    - expect: 'Email not found' error shown

### 3. Search

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC_SRCH_01 Search for existing product

**File:** `tests/ui/DemoWebShop/search.spec.ts`

**Steps:**
  1. Type 'laptop' in the search box and click 'Search'
    - expect: Search results page lists matching products such as '14.1-inch Laptop'

#### 3.2. TC_SRCH_02 Search with no results, empty and short term

**File:** `tests/ui/DemoWebShop/search.spec.ts`

**Steps:**
  1. Search for 'xyzabc123'
    - expect: 'No products were found that matched your criteria.' shown
  2. Search with empty box
    - expect: Alert 'Please enter some search keyword' shown
  3. Search for 'ab'
    - expect: Warning that search term minimum length is 3 characters

#### 3.3. TC_SRCH_03 Advanced search

**File:** `tests/ui/DemoWebShop/search.spec.ts`

**Steps:**
  1. Open Search page, tick 'Advanced search', choose a category, set price range and search
    - expect: Only products within the category and price range are listed

### 4. Catalog and Product

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC_CAT_01 Navigate categories

**File:** `tests/ui/DemoWebShop/catalog.spec.ts`

**Steps:**
  1. Click each top menu: Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, Gift Cards
    - expect: Each page opens with correct title, breadcrumb and products/sub-categories

#### 4.2. TC_CAT_02 Sort, page size and view mode

**File:** `tests/ui/DemoWebShop/catalog.spec.ts`

**Steps:**
  1. Open Books; sort by 'Price: Low to High'
    - expect: Products ordered ascending by price
  2. Change display per page and switch to List view
    - expect: Page size and layout update accordingly

#### 4.3. TC_CAT_03 Product details page

**File:** `tests/ui/DemoWebShop/catalog.spec.ts`

**Steps:**
  1. Open any product
    - expect: Name, image, price, description, quantity, Add to cart, Add to wishlist, email a friend are displayed

#### 4.4. TC_CAT_04 Product review

**File:** `tests/ui/DemoWebShop/catalog.spec.ts`

**Steps:**
  1. As guest open a product's 'Add your review' and submit
    - expect: Message that only registered users can write reviews
  2. Login, submit review with title, text and rating
    - expect: Review is accepted and success message shown

### 5. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC_CART_01 Add product to cart

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. Open '14.1-inch Laptop' and click 'Add to cart'
    - expect: Green bar 'The product has been added to your shopping cart'
    - expect: Header cart count becomes 1

#### 5.2. TC_CART_02 Update quantity

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. In the cart set quantity to 3 and click 'Update shopping cart'
    - expect: Line total and subtotal update correctly
  2. Set quantity to 0 and update
    - expect: Item is removed from the cart

#### 5.3. TC_CART_03 Remove item and empty cart

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. Add item, tick 'Remove' and click 'Update shopping cart'
    - expect: 'Your Shopping Cart is empty!' displayed

#### 5.4. TC_CART_04 Invalid quantity values

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. Enter -1, 'abc' and a very large number as quantity then update
    - expect: Invalid values are rejected or corrected without errors/crash

#### 5.5. TC_CART_05 Product requiring attributes

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. Open 'Build your own cheap computer' and click Add to cart without selecting required options
    - expect: Add to cart succeeds with default options or validation shown as per configuration

#### 5.6. TC_CART_06 Cart persistence after login

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. As guest add a product, then login
    - expect: Product remains in the cart after login

#### 5.7. TC_CART_07 Coupon and gift card

**File:** `tests/ui/DemoWebShop/cart.spec.ts`

**Steps:**
  1. Enter invalid coupon code and click 'Apply coupon'
    - expect: 'The coupon code you entered couldn't be applied' shown
  2. Enter invalid gift card code and apply
    - expect: Gift card error shown

### 6. Checkout

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC_CHK_01 Complete checkout (happy path)

**File:** `tests/ui/DemoWebShop/checkout.spec.ts`

**Steps:**
  1. Login, add a product, open cart, accept terms and click 'Checkout'
    - expect: Checkout page opens
  2. Fill/select billing address (country, city, address, zip, phone) and Continue
    - expect: Shipping address step opens
  3. Continue through shipping address, shipping method (Ground), payment method (COD), payment information
    - expect: Each step advances
  4. Review order and click 'Confirm'
    - expect: 'Your order has been successfully processed!' with an order number
    - expect: Order appears in My account > Orders

#### 6.2. TC_CHK_02 Checkout without accepting terms

**File:** `tests/ui/DemoWebShop/checkout.spec.ts`

**Steps:**
  1. Add product, in cart click 'Checkout' without ticking terms of service
    - expect: Popup asks to accept terms of service

#### 6.3. TC_CHK_03 Guest checkout

**File:** `tests/ui/DemoWebShop/checkout.spec.ts`

**Steps:**
  1. As guest add product and click Checkout
    - expect: Page offers Checkout as Guest, Register, or Login
  2. Choose 'Checkout as Guest' and complete steps
    - expect: Order completes successfully

#### 6.4. TC_CHK_04 Billing address validation

**File:** `tests/ui/DemoWebShop/checkout.spec.ts`

**Steps:**
  1. Leave required billing fields blank and click Continue
    - expect: Required field errors displayed; checkout does not advance

#### 6.5. TC_CHK_05 Shipping estimate

**File:** `tests/ui/DemoWebShop/checkout.spec.ts`

**Steps:**
  1. In cart, use 'Estimate shipping' with country and zip
    - expect: Available shipping options and costs are shown

### 7. Wishlist, Compare and Newsletter

**Seed:** `tests/seed.spec.ts`

#### 7.1. TC_WISH_01 Add to wishlist and move to cart

**File:** `tests/ui/DemoWebShop/wishlist.spec.ts`

**Steps:**
  1. Open a product and click 'Add to wishlist'
    - expect: Success message; wishlist count becomes 1
  2. Open Wishlist, tick 'Add to cart' and click 'Add to cart'
    - expect: Product is moved to the cart

#### 7.2. TC_CMP_01 Compare products

**File:** `tests/ui/DemoWebShop/wishlist.spec.ts`

**Steps:**
  1. Click 'Add to compare list' on two products and open the comparison page
    - expect: Both products are compared side by side; 'Clear list' empties it

#### 7.3. TC_NEWS_01 Newsletter subscription

**File:** `tests/ui/DemoWebShop/newsletter.spec.ts`

**Steps:**
  1. Enter valid email in newsletter box and click Subscribe
    - expect: Message about subscription / verification email shown
  2. Enter invalid email and subscribe
    - expect: 'Enter valid email' message shown

### 8. My Account

**Seed:** `tests/seed.spec.ts`

#### 8.1. TC_ACC_01 Update customer info

**File:** `tests/ui/DemoWebShop/account.spec.ts`

**Steps:**
  1. Login, open My account > Customer info, change first name and Save
    - expect: Changes saved and reflected on page

#### 8.2. TC_ACC_02 Add and delete address

**File:** `tests/ui/DemoWebShop/account.spec.ts`

**Steps:**
  1. Open Addresses > Add new, fill required fields and Save
    - expect: Address listed
  2. Click Delete and confirm
    - expect: Address removed

#### 8.3. TC_ACC_03 Change password

**File:** `tests/ui/DemoWebShop/account.spec.ts`

**Steps:**
  1. Open Change password, enter wrong old password
    - expect: Error 'Old password doesn't match'
  2. Enter mismatched new/confirm passwords
    - expect: Mismatch error shown

#### 8.4. TC_ACC_04 View order history

**File:** `tests/ui/DemoWebShop/account.spec.ts`

**Steps:**
  1. Open My account > Orders and click 'Details' on an order
    - expect: Order details, totals and addresses displayed correctly

### 9. Non-functional

**Seed:** `tests/seed.spec.ts`

#### 9.1. TC_NF_01 Cross-browser compatibility

**File:** `tests/ui/DemoWebShop/nonfunctional.spec.ts`

**Steps:**
  1. Run login, add to cart and checkout in Chrome, Firefox, Edge
    - expect: Behavior and layout identical across browsers

#### 9.2. TC_NF_02 Responsive layout

**File:** `tests/ui/DemoWebShop/nonfunctional.spec.ts`

**Steps:**
  1. Resize viewport to 375px, 768px and 1920px width
    - expect: No overlapping or clipped content; menus and forms remain usable

#### 9.3. TC_NF_03 Keyboard accessibility

**File:** `tests/ui/DemoWebShop/nonfunctional.spec.ts`

**Steps:**
  1. Use Tab/Shift+Tab/Enter to log in and add a product to cart
    - expect: All controls are reachable with visible focus; forms submit via Enter
  2. Check images for alt text and inputs for labels
    - expect: Meaningful alt text and labels exist

#### 9.4. TC_NF_04 Security basics

**File:** `tests/ui/DemoWebShop/nonfunctional.spec.ts`

**Steps:**
  1. Enter <script>alert(1)</script> and ' OR 1=1 -- in search and login fields
    - expect: Input is not executed; no SQL error or script alert
  2. After logout press browser Back
    - expect: Account pages are not accessible without login

#### 9.5. TC_NF_05 Page load performance

**File:** `tests/ui/DemoWebShop/nonfunctional.spec.ts`

**Steps:**
  1. Load home, category and product pages and note load time
    - expect: Pages load within ~3 seconds on normal broadband with no console errors or broken images
