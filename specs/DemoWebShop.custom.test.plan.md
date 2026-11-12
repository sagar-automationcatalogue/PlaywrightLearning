# Demo Web Shop - Categories Test Plan

## Application Overview

Manual test cases for the product Categories module of https://demowebshop.tricentis.com/ (Books, Computers [Desktops, Notebooks, Accessories], Electronics [Camera & photo, Cell phones], Apparel & Shoes, Digital downloads, Jewelry, Gift Cards). Each case: Testcase Name, TestCase ID, Steps, Module/Feature (suite name), Expected Result. Record Actual Result and Status (Pass/Fail) per case during execution; both are blank until executed. Every case is independent and starts from a fresh session on the home page.

## Test Scenarios

### 1. Module: Categories - Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC_CATG_01 Top menu displays all categories

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open the home page
    - expect: Top menu shows Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, Gift Cards
  2. Verify left-side 'Categories' block
    - expect: Same seven categories are listed

#### 1.2. TC_CATG_02 Open each main category from the top menu

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Click each top menu category one at a time
    - expect: URL matches category (e.g. /books, /computers)
    - expect: Page title and heading match category name
    - expect: Breadcrumb shows Home / <Category>
    - expect: Products or sub-category tiles are displayed

#### 1.3. TC_CATG_03 Open each category from the left Categories block

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. From the home page click each entry in the left Categories block
    - expect: Correct category page opens and the entry is highlighted/expanded

#### 1.4. TC_CATG_04 Sub-categories of Computers

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Click Computers
    - expect: Tiles for Desktops, Notebooks, Accessories are shown
  2. Click each sub-category tile
    - expect: Matching page opens with breadcrumb Home / Computers / <Sub-category>
    - expect: Products are listed

#### 1.5. TC_CATG_05 Sub-categories of Electronics

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Click Electronics
    - expect: Tiles for Camera, photo and Cell phones are shown
  2. Open each sub-category
    - expect: Products are listed with correct breadcrumb

#### 1.6. TC_CATG_06 Breadcrumb navigation

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Computers > Notebooks and click 'Computers' in the breadcrumb
    - expect: Computers category page opens
  2. Click 'Home' in the breadcrumb
    - expect: Home page opens

#### 1.7. TC_CATG_07 Browser Back/Forward between categories

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books, then Jewelry, then press Back
    - expect: Books page is shown
  2. Press Forward
    - expect: Jewelry page is shown

#### 1.8. TC_CATG_08 Non-existent category URL

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Navigate to /nonexistentcategory
    - expect: 'Page not found' message is displayed
    - expect: Header and menu still work

### 2. Module: Categories - Product Listing

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC_CATG_09 Product tile content

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books
    - expect: Each product shows image, name link, short description, price and 'Add to cart' button

#### 2.2. TC_CATG_10 Open product from category

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Click a product name/image in Books
    - expect: Product details page opens with the same name and price
    - expect: Breadcrumb includes Books

#### 2.3. TC_CATG_11 Add to cart from category listing

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Click 'Add to cart' on a simple product (e.g. Computing and Internet)
    - expect: Green bar 'The product has been added to your shopping cart'
    - expect: Header cart count increases by 1

#### 2.4. TC_CATG_12 Add to cart on product needing options

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Computers > Desktops and click 'Add to cart' on 'Build your own computer'
    - expect: Product details page opens to choose required options rather than adding directly

#### 2.5. TC_CATG_13 Empty category message

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open a category with no products, such as Computers > Accessories, if no products exist, or confirm none exist
    - expect: 'No products were found in this category' or the product list is displayed correctly

#### 2.6. TC_CATG_14 Price display and currency

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books and compare listed prices with product detail pages
    - expect: Prices are in the same currency and format with two decimals and match on both pages

### 3. Module: Categories - Sort, Page Size, View and Filters

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC_CATG_15 Sort by Name A to Z / Z to A

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books and choose 'Name: A to Z'
    - expect: Products are alphabetical ascending
  2. Choose 'Name: Z to A'
    - expect: Products are alphabetical descending

#### 3.2. TC_CATG_16 Sort by Price

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Choose 'Price: Low to High'
    - expect: Prices ascending
  2. Choose 'Price: High to Low'
    - expect: Prices descending

#### 3.3. TC_CATG_17 Sort by Created on and Position

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Choose 'Created on' then 'Position'
    - expect: List reorders without errors and URL contains orderby parameter

#### 3.4. TC_CATG_18 Display per page

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books and select 4, 8 and 12 in 'Display per page'
    - expect: No more than the selected number of products appear per page
    - expect: Pager appears when products exceed the page size

#### 3.5. TC_CATG_19 Pagination

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Set display per page to 4 on a category with more than 4 products and click page 2 / Next
    - expect: Next set of products is shown
    - expect: Previous/First links work and current page is highlighted

#### 3.6. TC_CATG_20 Grid and List view

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Switch 'View as' to List
    - expect: Products shown in list layout with descriptions
  2. Switch back to Grid
    - expect: Products shown in grid layout

#### 3.7. TC_CATG_21 Filter by price range

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open Books and click a price range in 'Filter by price' (e.g. 25.00 - 50.00)
    - expect: Only products within the range are listed
    - expect: 'Remove Filter' link appears
  2. Click 'Remove Filter'
    - expect: All products are listed again

#### 3.8. TC_CATG_22 Combine sort, page size and filter

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Apply price filter, sort by price low to high and set page size 4
    - expect: Results satisfy all selections at once

#### 3.9. TC_CATG_23 Sort and view settings after navigation

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Sort Books by price, open a product, then press Back
    - expect: Sort selection is retained on the category page

### 4. Module: Categories - Compare and Wishlist

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC_CATG_24 Add products from category to compare

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open a category product page and click 'Add to compare list' for two products (compare is on product page)
    - expect: Confirmation shown
    - expect: Comparison page lists both products side by side

#### 4.2. TC_CATG_25 Recently viewed products

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open several products from different categories
    - expect: 'Recently viewed products' lists them most recent first

### 5. Module: Categories - Negative and Security

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC_CATG_26 Invalid sort/page parameters in URL

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open /books?orderby=999&pagesize=-1&pagenumber=abc
    - expect: Page loads with defaults and no server error or stack trace

#### 5.2. TC_CATG_27 Script injection in category URL parameters

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Open /books?orderby=<script>alert(1)</script>
    - expect: No script alert executes
    - expect: Page loads normally or shows safe error

#### 5.3. TC_CATG_28 Category access as guest and logged-in user

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Browse Books as guest, then log in and browse again
    - expect: Same category content is displayed in both states

### 6. Module: Categories - Non-functional

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC_CATG_29 Page load performance

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Load each category page and record load time
    - expect: Pages load within about 3 seconds with no broken images or console errors

#### 6.2. TC_CATG_30 Responsive layout

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. View Books at 375px, 768px and 1920px widths
    - expect: Menu, filters and product tiles remain readable and usable without overlap

#### 6.3. TC_CATG_31 Keyboard accessibility

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Use Tab/Enter to reach and open a category, change sort option and add a product to cart
    - expect: All controls are reachable in logical order with visible focus

#### 6.4. TC_CATG_32 Image alt text and page titles

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Inspect product images and page title on category pages
    - expect: Images have alt/title text and each page has a unique, meaningful title

#### 6.5. TC_CATG_33 Cross-browser behavior

**File:** `tests/ui/DemoWebShop/categories.spec.ts`

**Steps:**
  1. Repeat navigation, sort and filter in Chrome, Firefox and Edge
    - expect: Behavior and layout are consistent
