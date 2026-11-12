// spec: specs/DemoWebShop.custom.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect, Page } from '@playwright/test';
import { demoWebShopBaseURL } from '../../../src/config/EnvironmentConfig';
import { TC_01_Authentication } from '../../../test-data/demoWebShop';

const mainCategories: Record<string, string> = {
  'Books': '/books',
  'Computers': '/computers',
  'Electronics': '/electronics',
  'Apparel & Shoes': '/apparel-shoes',
  'Digital downloads': '/digital-downloads',
  'Jewelry': '/jewelry',
  'Gift Cards': '/gift-cards',
};
const computersSubCategories = ['Desktops', 'Notebooks', 'Accessories'];
const electronicsSubCategories = ['Camera, photo', 'Cell phones'];
const simpleProduct = 'Computing and Internet';
const optionProduct = 'Build your own computer';
const maxLoadTimeMs = 5000;

const baseUrl = demoWebShopBaseURL.replace(/\/$/, '');
const url = (path: string) => baseUrl + path;

class CategoriesPage {
  constructor(readonly page: Page) {}
  topMenu = this.page.locator('ul.top-menu');
  leftMenu = this.page.locator('.block-category-navigation');
  breadcrumb = this.page.locator('.breadcrumb');
  heading = this.page.locator('.page-title h1');
  products = this.page.locator('.product-item');
  titles = this.page.locator('.product-item .product-title a');
  prices = this.page.locator('.product-item .prices .actual-price');
  subTiles = this.page.locator('.sub-category-item .title a');
  sort = this.page.locator('#products-orderby');
  pageSize = this.page.locator('#products-pagesize');
  viewMode = this.page.locator('#products-viewmode');
  pager = this.page.locator('.pager');
  removeFilter = this.page.getByRole('link', { name: 'Remove Filter' });
  notification = this.page.locator('#bar-notification');
  cartQty = this.page.locator('.cart-qty').first();

  async open(path: string) { await this.page.goto(url(path)); }

  async verifyCategory(name: string, path: string) {
    await expect(this.page).toHaveURL(new RegExp(path + '(\\?.*)?$'));
    await expect(this.heading).toContainText(name);
    await expect(this.breadcrumb).toContainText(name);
    await expect(this.products.or(this.subTiles).first()).toBeVisible();
  }

  async getTitles() { return (await this.titles.allInnerTexts()).map(t => t.trim()); }
  async getPrices() {
    return (await this.prices.allInnerTexts()).map(t => parseFloat(t.replace(/[^0-9.]/g, '')));
  }
  async selectOption(dropdown: ReturnType<Page['locator']>, label: string) {
    await Promise.all([
      this.page.waitForLoadState('load'),
      dropdown.selectOption({ label }),
    ]);
    await expect(dropdown.locator('option:checked')).toHaveText(label);
  }
  async cartCount() {
    return parseInt((await this.cartQty.innerText()).replace(/\D/g, '') || '0', 10);
  }
}

const isSorted = (values: (string | number)[], dir: 'asc' | 'desc') => {
  const copy = [...values].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  if (dir === 'desc') copy.reverse();
  return JSON.stringify(copy) === JSON.stringify(values);
};

test.describe('Module: Categories - Navigation', () => {
  test('TC_CATG_01 Top menu displays all categories', async ({ page }) => {
    // Open the home page
    const c = new CategoriesPage(page);
    await page.goto(demoWebShopBaseURL);
    for (const name of Object.keys(mainCategories)) {
      await expect(c.topMenu.getByRole('link', { name, exact: true }).first()).toBeVisible();
      // Verify left-side 'Categories' block
      await expect(c.leftMenu.getByRole('link', { name, exact: true }).first()).toBeVisible();
    }
  });

  test('TC_CATG_02 Open each main category from the top menu', async ({ page }) => {
    const c = new CategoriesPage(page);
    for (const [name, path] of Object.entries(mainCategories)) {
      // Click each top menu category one at a time
      await page.goto(demoWebShopBaseURL);
      await c.topMenu.getByRole('link', { name, exact: true }).first().click();
      await c.verifyCategory(name, path);
    }
  });

  test('TC_CATG_03 Open each category from the left Categories block', async ({ page }) => {
    const c = new CategoriesPage(page);
    for (const [name, path] of Object.entries(mainCategories)) {
      // From the home page click each entry in the left Categories block
      await page.goto(demoWebShopBaseURL);
      await c.leftMenu.getByRole('link', { name, exact: true }).first().click();
      await c.verifyCategory(name, path);
    }
  });

  test('TC_CATG_04 Sub-categories of Computers', async ({ page }) => {
    const c = new CategoriesPage(page);
    for (const sub of computersSubCategories) {
      // Click Computers, then each sub-category tile
      await c.open('/computers');
      await expect(c.subTiles.filter({ hasText: sub })).toBeVisible();
      await c.subTiles.filter({ hasText: sub }).click();
      await expect(c.heading).toContainText(sub);
      await expect(c.breadcrumb).toContainText('Computers');
      await expect(c.breadcrumb).toContainText(sub);
      await expect(c.products.first()).toBeVisible();
    }
  });

  test('TC_CATG_05 Sub-categories of Electronics', async ({ page }) => {
    const c = new CategoriesPage(page);
    for (const sub of electronicsSubCategories) {
      // Click Electronics, then open each sub-category
      await c.open('/electronics');
      await expect(c.subTiles.filter({ hasText: sub })).toBeVisible();
      await c.subTiles.filter({ hasText: sub }).click();
      await expect(c.heading).toContainText(sub);
      await expect(c.breadcrumb).toContainText('Electronics');
      await expect(c.products.first()).toBeVisible();
    }
  });

  test('TC_CATG_06 Breadcrumb navigation', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Open Computers > Notebooks and click 'Computers' in the breadcrumb
    await c.open('/computers');
    await c.subTiles.filter({ hasText: 'Notebooks' }).click();
    await c.breadcrumb.getByRole('link', { name: 'Computers' }).click();
    await c.verifyCategory('Computers', '/computers');

    // Click 'Home' in the breadcrumb
    await c.breadcrumb.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(new RegExp('^' + baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
  });

  test('TC_CATG_07 Browser Back/Forward between categories', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Open Books, then Jewelry, then press Back
    await c.open('/books');
    await c.open('/jewelry');
    await page.goBack();
    await expect(c.heading).toContainText('Books');

    // Press Forward
    await page.goForward();
    await expect(c.heading).toContainText('Jewelry');
  });

  test('TC_CATG_08 Non-existent category URL', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Navigate to /nonexistentcategory
    await c.open('/nonexistentcategory');
    await expect(page.getByText('The page you requested was not found')).toBeVisible();
    await expect(c.topMenu).toBeVisible();
  });
});

test.describe('Module: Categories - Product Listing', () => {
  test('TC_CATG_09 Product tile content', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Open Books
    await c.open('/books');
    const count = await c.products.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const tile = c.products.nth(i);
      await expect(tile.locator('img').first()).toBeVisible();
      await expect(tile.locator('.product-title a')).toBeVisible();
      await expect(tile.locator('.prices .actual-price')).toBeVisible();
      await expect(tile.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  });

  test('TC_CATG_10 Open product from category', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Click a product name in Books
    await c.open('/books');
    const first = c.products.first();
    const name = (await first.locator('.product-title a').innerText()).trim();
    const price = (await first.locator('.prices .actual-price').innerText()).trim();
    await first.locator('.product-title a').click();
    await expect(page.locator('.product-name h1')).toHaveText(name);
    await expect(page.locator('.product-price').first()).toContainText(price);
    await expect(c.breadcrumb).toContainText('Books');
  });

  test('TC_CATG_11 Add to cart from category listing', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Click 'Add to cart' on a simple product
    await c.open('/books');
    const before = await c.cartCount();
    await c.products.filter({ hasText: simpleProduct }).getByRole('button', { name: 'Add to cart' }).click();
    await expect(c.notification).toContainText('The product has been added to your shopping cart');
    await expect(c.cartQty).toHaveText(`(${before + 1})`);
  });

  test('TC_CATG_12 Add to cart on product needing options', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Click 'Add to cart' on 'Build your own computer'
    await c.open('/desktops');
    await c.products.filter({ hasText: optionProduct }).first().getByRole('button', { name: 'Add to cart' }).click();
    await expect(page).toHaveURL(/build-your-own-computer/);
    await expect(page.locator('.product-name h1')).toHaveText(optionProduct);
  });

  test('TC_CATG_13 Empty category message', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Open Computers > Accessories
    await c.open('/accessories');
    await expect(c.heading).toContainText('Accessories');
    const hasProducts = (await c.products.count()) > 0;
    if (!hasProducts) {
      await expect(page.getByText('No products were found')).toBeVisible();
    }
  });

  test('TC_CATG_14 Price display and currency', async ({ page }) => {
    const c = new CategoriesPage(page);
    // Open Books and compare listed prices with product detail pages
    await c.open('/books');
    const listed = (await c.prices.allInnerTexts()).map(t => t.trim());
    const names = await c.getTitles();
    for (const p of listed) expect(p).toMatch(/^\d{1,3}(,\d{3})*\.\d{2}$/);
    for (let i = 0; i < Math.min(names.length, 3); i++) {
      await page.getByRole('link', { name: names[i], exact: true }).first().click();
      await expect(page.locator('.product-price').first()).toContainText(listed[i]);
      await page.goBack();
    }
  });
});

test.describe('Module: Categories - Sort, Page Size, View and Filters', () => {
  test('TC_CATG_15 Sort by Name A to Z / Z to A', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.sort, 'Name: A to Z');
    expect(isSorted(await c.getTitles(), 'asc')).toBeTruthy();
    await c.selectOption(c.sort, 'Name: Z to A');
    expect(isSorted(await c.getTitles(), 'desc')).toBeTruthy();
  });

  test('TC_CATG_16 Sort by Price', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.sort, 'Price: Low to High');
    expect(isSorted(await c.getPrices(), 'asc')).toBeTruthy();
    await c.selectOption(c.sort, 'Price: High to Low');
    expect(isSorted(await c.getPrices(), 'desc')).toBeTruthy();
  });

  test('TC_CATG_17 Sort by Created on and Position', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.sort, 'Created on');
    await expect(page).toHaveURL(/orderby=15/);
    await expect(c.products.first()).toBeVisible();
    await c.selectOption(c.sort, 'Position');
    await expect(page).toHaveURL(/orderby=0/);
    await expect(c.products.first()).toBeVisible();
  });

  test('TC_CATG_18 Display per page', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    for (const size of ['4', '8', '12']) {
      await c.selectOption(c.pageSize, size);
      expect(await c.products.count()).toBeLessThanOrEqual(Number(size));
    }
    await c.selectOption(c.pageSize, '4');
    await expect(c.pager).toBeVisible();
  });

  test('TC_CATG_19 Pagination', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.pageSize, '4');
    const firstPage = await c.getTitles();
    await c.pager.getByRole('link', { name: '2', exact: true }).first().click();
    await expect(c.pager.locator('.current-page')).toHaveText('2');
    const secondPage = await c.getTitles();
    expect(secondPage.length).toBeGreaterThan(0);
    expect(secondPage).not.toEqual(firstPage);
    await c.pager.getByRole('link', { name: 'Previous' }).click();
    await expect(c.pager.locator('.current-page')).toHaveText('1');
  });

  test('TC_CATG_20 Grid and List view', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.viewMode, 'List');
    await expect(page.locator('.product-list')).toBeVisible();
    await c.selectOption(c.viewMode, 'Grid');
    await expect(page.locator('.product-grid')).toBeVisible();
  });

  test('TC_CATG_21 Filter by price range', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    const all = await c.products.count();
    await page.locator('.price-range-selector').getByRole('link', { name: '25.00 - 50.00' }).click();
    await expect(c.removeFilter).toBeVisible();
    for (const p of await c.getPrices()) {
      expect(p).toBeGreaterThanOrEqual(25);
      expect(p).toBeLessThanOrEqual(50);
    }
    await c.removeFilter.click();
    await expect(c.products).toHaveCount(all);
  });

  test('TC_CATG_22 Combine sort, page size and filter', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await page.locator('.price-range-selector').getByRole('link', { name: '25.00 - 50.00' }).click();
    await c.selectOption(c.sort, 'Price: Low to High');
    await c.selectOption(c.pageSize, '4');
    const prices = await c.getPrices();
    expect(prices.length).toBeLessThanOrEqual(4);
    expect(isSorted(prices, 'asc')).toBeTruthy();
    for (const p of prices) {
      expect(p).toBeGreaterThanOrEqual(25);
      expect(p).toBeLessThanOrEqual(50);
    }
  });

  test('TC_CATG_23 Sort and view settings after navigation', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.sort, 'Price: Low to High');
    await c.titles.first().click();
    await page.goBack();
    await expect(c.sort.locator('option:checked')).toHaveText('Price: Low to High');
  });
});

test.describe('Module: Categories - Compare and Wishlist', () => {
  test('TC_CATG_24 Add products from category to compare', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/notebooks');
    const names: string[] = [];
    for (let i = 0; i < 2; i++) {
      await c.open('/notebooks');
      await c.titles.nth(i).click();
      names.push((await page.locator('.product-name h1').innerText()).trim());
      await page.getByRole('button', { name: 'Add to compare list' }).click();
      await expect(c.notification).toContainText('The product has been added to your product comparison');
    }
    await page.goto(url('/compareproducts'));
    for (const n of names) {
      await expect(page.locator('.compare-products-table').getByRole('link', { name: n, exact: true })).toBeVisible();
    }
    await page.getByRole('link', { name: 'Clear list' }).click();
    await expect(page.getByText('You have no items to compare.')).toBeVisible();
  });

  test('TC_CATG_25 Recently viewed products', async ({ page }) => {
    const c = new CategoriesPage(page);
    const viewed: string[] = [];
    for (const path of ['/books', '/jewelry', '/notebooks']) {
      await c.open(path);
      await c.titles.first().click();
      viewed.push((await page.locator('.product-name h1').innerText()).trim());
    }
    await page.goto(url('/recentlyviewedproducts'));
    const listed = await c.getTitles();
    expect(listed).toEqual([...viewed].reverse());
  });
});

test.describe('Module: Categories - Negative and Security', () => {
  test('TC_CATG_26 Invalid sort/page parameters in URL', async ({ page }) => {
    const c = new CategoriesPage(page);
    const response = await page.goto(url('/books?orderby=999&pagesize=-1&pagenumber=abc'));
    expect(response?.status()).toBeLessThan(500);
    await expect(c.heading).toContainText('Books');
    await expect(page.getByText(/stack trace|Server Error/i)).toHaveCount(0);
  });

  test('TC_CATG_27 Script injection in category URL parameters', async ({ page }) => {
    let dialogSeen = false;
    page.on('dialog', async d => { dialogSeen = true; await d.dismiss(); });
    const response = await page.goto(url('/books?orderby=<script>alert(1)</script>'));
    expect(response?.status()).toBeLessThan(500);
    await page.waitForLoadState('load');
    expect(dialogSeen).toBeFalsy();
  });

  test('TC_CATG_28 Category access as guest and logged-in user', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    const guestTitles = await c.getTitles();
    await page.getByRole('link', { name: 'Log in', exact: true }).click();
    await page.getByLabel('Email:', { exact: true }).fill(TC_01_Authentication.email);
    await page.getByLabel('Password:', { exact: true }).fill(TC_01_Authentication.validPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible();
    await c.open('/books');
    expect(await c.getTitles()).toEqual(guestTitles);
  });
});

test.describe('Module: Categories - Non-functional', () => {
  test('TC_CATG_29 Page load performance', async ({ page }) => {
    for (const [name, path] of Object.entries(mainCategories)) {
      const start = Date.now();
      await page.goto(url(path), { waitUntil: 'load' });
      const elapsed = Date.now() - start;
      expect(elapsed, `${name} load time`).toBeLessThan(maxLoadTimeMs);
      const broken = await page.locator('img').evaluateAll(
        imgs => (imgs as HTMLImageElement[]).filter(i => i.complete && i.naturalWidth === 0).length);
      expect(broken, `${name} broken images`).toBe(0);
    }
  });

  test('TC_CATG_30 Responsive layout', async ({ page }) => {
    const c = new CategoriesPage(page);
    for (const size of [{ width: 375, height: 800 }, { width: 768, height: 1024 }, { width: 1920, height: 1080 }]) {
      await page.setViewportSize(size);
      await c.open('/books');
      await expect(c.heading).toBeVisible();
      await expect(c.products.first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 20);
      expect(overflow, `horizontal overflow at ${size.width}px`).toBeFalsy();
    }
  });

  test('TC_CATG_31 Keyboard accessibility', async ({ page }) => {
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.sort.focus();
    await expect(c.sort).toBeFocused();
    await c.pageSize.focus();
    await expect(c.pageSize).toBeFocused();
    const addBtn = c.products.first().getByRole('button', { name: 'Add to cart' });
    await addBtn.focus();
    await expect(addBtn).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(c.notification).toContainText('The product has been added to your shopping cart');
  });

  test('TC_CATG_32 Image alt text and page titles', async ({ page }) => {
    const c = new CategoriesPage(page);
    const titles = new Set<string>();
    for (const [name, path] of Object.entries(mainCategories)) {
      await c.open(path);
      const title = await page.title();
      expect(title).toContain(name.split(' ')[0]);
      titles.add(title);
    }
    expect(titles.size).toBe(Object.keys(mainCategories).length);
    await c.open('/books');
    const missingAlt = await c.products.locator('img').evaluateAll(
      imgs => imgs.filter(i => !(i.getAttribute('alt') || i.getAttribute('title'))).length);
    expect(missingAlt).toBe(0);
  });

  test('TC_CATG_33 Cross-browser behavior', async ({ page, browserName }) => {
    test.info().annotations.push({ type: 'note', description: `Runs on ${browserName}; add firefox/webkit projects in playwright.config.ts for full coverage` });
    const c = new CategoriesPage(page);
    await c.open('/books');
    await c.selectOption(c.sort, 'Price: Low to High');
    expect(isSorted(await c.getPrices(), 'asc')).toBeTruthy();
    await page.locator('.price-range-selector').getByRole('link', { name: '25.00 - 50.00' }).click();
    await expect(c.removeFilter).toBeVisible();
  });
});
