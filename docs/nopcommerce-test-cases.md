# nopCommerce test cases

**Project:** Playwright / TypeScript  
**Target:** nopCommerce live store demo  
**Source plan:** `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/docs/functional-test-plan.md`  
**Exploration basis:** 20 December 2026 walkthrough of the live demos  
**Document status:** Draft for review  
**Case count:** 111 (94 Ready, 8 Limited, 9 Blocked)  
**Next step:** automation

This document specifies detailed functional cases for the nopCommerce / Playwright project only. It covers every `NOP-*` area in the approved functional test plan.

## 1. How to read a case

Each case has:

| Field | Meaning |
| --- | --- |
| Id | Stable case id |
| Plan area | Named area from the functional test plan |
| Title | Short name of the check |
| Status | `Ready` if the demo can support the case. `Blocked` if the demo cannot support the happy path. `Limited` if only part of the flow can be asserted. |
| Preconditions | State required before the steps |
| Steps | User actions |
| Expected results | Observable outcomes |
| Notes | Shared data, hourly reset, and disconnected storefront/admin |

A `Blocked` case is still specified so later automation does not invent a happy path the site cannot support.

## 2. Sites, credentials, and shared rules

| Item | Value |
| --- | --- |
| Demo landing page | `https://www.nopcommerce.com/en/demo` |
| Storefront | `https://demo.nopcommerce.com/` |
| Storefront login | `https://demo.nopcommerce.com/login` |
| Storefront register | `https://demo.nopcommerce.com/register` |
| Admin | `https://admin-demo.nopcommerce.com/admin/` redirects to `https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F` |
| Admin credentials shown on the admin login page | Email `admin@yourstore.com`  Password `admin` |
| Storefront credentials | None published. Register a unique customer. |
| Version observed | nopCommerce 4.90.4 |

Shared rules for every case:

- Storefront and admin are separate stores. Never expect a storefront customer, cart, review, or order to appear in admin, or an admin change to appear on the storefront.
- Both demos reset every hour. Keep a scenario inside one reset window. After a reset, re-register. Do not depend on yesterday’s order numbers, review counts, or account emails.
- Other visitors share both demos. Use unique emails and unique review titles. Do not assert exact catalog counts, dashboard totals, or seeded order counts as fixed forever. Prefer presence checks and data the case created.
- Prefer seeded products that were present during exploration: HTC smartphone, Build your own computer, Apple MacBook Pro, `$25 Virtual Gift Card`. If a product is missing after a reset or a visitor edit, pick another in-stock product and record the substitution.
- Complete paid-looking orders only with **Check / Money Order**. Do not enter a real card number.
- Do not save admin Settings, change payment methods, delete seeded catalog or orders, or run admin Maintenance.
- Unique customer email pattern: `qa.nop.<yyyymmddhhmmss>.<nnn>@example.com`. Password pattern: `Test@12345`.
- Storefront times were observed in Pacific time. Assert that a date is present; do not require a specific timezone label unless the page shows one.

## 3. Coverage map

| Plan area | Case ids |
| --- | --- |
| NOP-ENTRY | NOP-ENTRY-001 to NOP-ENTRY-004 |
| NOP-HOME | NOP-HOME-001 to NOP-HOME-004 |
| NOP-CATALOG | NOP-CATALOG-001 to NOP-CATALOG-005 |
| NOP-PDP | NOP-PDP-001 to NOP-PDP-005 |
| NOP-SEARCH | NOP-SEARCH-001 to NOP-SEARCH-004 |
| NOP-CART | NOP-CART-001 to NOP-CART-008 |
| NOP-WISHLIST | NOP-WISHLIST-001 to NOP-WISHLIST-003 |
| NOP-COMPARE | NOP-COMPARE-001 to NOP-COMPARE-002 |
| NOP-REGISTER | NOP-REGISTER-001 to NOP-REGISTER-004 |
| NOP-LOGIN | NOP-LOGIN-001 to NOP-LOGIN-005 |
| NOP-ACCOUNT | NOP-ACCOUNT-001 to NOP-ACCOUNT-008 |
| NOP-CHECKOUT-GUEST | NOP-CHECKOUT-GUEST-001 to NOP-CHECKOUT-GUEST-002 |
| NOP-CHECKOUT-ORDER | NOP-CHECKOUT-ORDER-001 to NOP-CHECKOUT-ORDER-003 |
| NOP-CHECKOUT-CARD | NOP-CHECKOUT-CARD-001 to NOP-CHECKOUT-CARD-002 |
| NOP-ORDERS | NOP-ORDERS-001 to NOP-ORDERS-005 |
| NOP-CURRENCY | NOP-CURRENCY-001 to NOP-CURRENCY-002 |
| NOP-REVIEW | NOP-REVIEW-001 to NOP-REVIEW-003 |
| NOP-CONTENT | NOP-CONTENT-001 to NOP-CONTENT-010 |
| NOP-ADMIN-AUTH | NOP-ADMIN-AUTH-001 to NOP-ADMIN-AUTH-004 |
| NOP-ADMIN-DASH | NOP-ADMIN-DASH-001 |
| NOP-ADMIN-CATALOG | NOP-ADMIN-CATALOG-001 to NOP-ADMIN-CATALOG-004 |
| NOP-ADMIN-SALES | NOP-ADMIN-SALES-001 to NOP-ADMIN-SALES-003 |
| NOP-ADMIN-CUSTOMERS | NOP-ADMIN-CUSTOMERS-001 to NOP-ADMIN-CUSTOMERS-003 |
| NOP-ADMIN-PROMO | NOP-ADMIN-PROMO-001 to NOP-ADMIN-PROMO-002 |
| NOP-ADMIN-CMS | NOP-ADMIN-CMS-001 to NOP-ADMIN-CMS-003 |
| NOP-ADMIN-CONFIG | NOP-ADMIN-CONFIG-001 to NOP-ADMIN-CONFIG-003 |
| NOP-ADMIN-SYSTEM | NOP-ADMIN-SYSTEM-001 to NOP-ADMIN-SYSTEM-003 |
| NOP-ADMIN-REPORTS | NOP-ADMIN-REPORTS-001 to NOP-ADMIN-REPORTS-003 |
| NOP-ISOLATION | NOP-ISOLATION-001 to NOP-ISOLATION-003 |

## 4. Test cases

### NOP-ENTRY — Demo landing page, reset notes, Frontend and Admin links

#### NOP-ENTRY-001

- **Plan area:** NOP-ENTRY
- **Title:** Landing page shows demo notes
- **Status:** Ready
- **Preconditions:** Browser can open `https://www.nopcommerce.com/en/demo`. If a Cloudflare “Verify you are human” check appears, complete it.
- **Steps:**
  1. Open `https://www.nopcommerce.com/en/demo`.
  2. Read the page title, heading, and demo notes.
- **Expected results:**
  - Page title is `Store Demo - nopCommerce`.
  - Heading includes `nopCommerce Store Demo`.
  - Page states that frontend and backend demo stores are not interconnected.
  - Page states that the site is reset to its original state every hour.
  - Tiles **Admin area** and **Frontend** are visible.
- **Notes:**
  - Shared data: none on this marketing page.
  - Hourly reset: the note is the published reset policy for the live demos.
  - Disconnected stores: the interconnectedness note is the source of that constraint.
  - Headless runs may receive HTTP 403 on this host until the challenge is cleared. Storefront and admin did not show the challenge during exploration.

#### NOP-ENTRY-002

- **Plan area:** NOP-ENTRY
- **Title:** Frontend tile opens the live storefront
- **Status:** Ready
- **Preconditions:** Landing page from NOP-ENTRY-001 is loaded.
- **Steps:**
  1. Click **Frontend**.
- **Expected results:**
  - A storefront page opens, typically in a new tab.
  - Final URL is `https://demo.nopcommerce.com/` or a redirect to that host.
  - Storefront home content is visible, including the category menu.
- **Notes:**
  - Shared data: storefront catalog may already have visitor changes.
  - Hourly reset: home content returns toward the seeded store after reset.
  - Disconnected stores: this link must open the storefront host, not the admin host.

#### NOP-ENTRY-003

- **Plan area:** NOP-ENTRY
- **Title:** Admin area tile opens the live admin login
- **Status:** Ready
- **Preconditions:** Landing page from NOP-ENTRY-001 is loaded.
- **Steps:**
  1. Click **Admin area**.
- **Expected results:**
  - Admin login opens, typically in a new tab.
  - URL is on `admin-demo.nopcommerce.com` and includes `/login`.
  - Page shows **Admin area demo** and the default admin email and password.
- **Notes:**
  - Shared data: admin credentials are public.
  - Hourly reset: admin data also resets hourly.
  - Disconnected stores: this link must open the admin host, not the storefront.

#### NOP-ENTRY-004

- **Plan area:** NOP-ENTRY
- **Title:** Direct storefront and admin URLs remain usable if the marketing page is challenged
- **Status:** Limited
- **Preconditions:** Known live URLs from the plan are available.
- **Steps:**
  1. Open `https://demo.nopcommerce.com/`.
  2. Open `https://admin-demo.nopcommerce.com/admin/`.
- **Expected results:**
  - Storefront home loads.
  - Admin redirects to the admin login page.
- **Notes:**
  - Shared data: same as the live demos.
  - Hourly reset: same as the live demos.
  - Disconnected stores: the two hosts stay separate.
  - Limited because this case does not replace NOP-ENTRY-001 to NOP-ENTRY-003. Use it only when the marketing host is blocked by Cloudflare. Reconfirm the landing-page links when that host is reachable.

### NOP-HOME — Storefront home, header, footer, category menu

#### NOP-HOME-001

- **Plan area:** NOP-HOME
- **Title:** Home page shows header, welcome content, and featured products
- **Status:** Ready
- **Preconditions:** Storefront is reachable. User is logged out. Cart may be empty or leftover from the same browser cookie.
- **Steps:**
  1. Open `https://demo.nopcommerce.com/`.
  2. Inspect header, welcome text, featured products, and news.
- **Expected results:**
  - Header shows currency dropdown, Register, Log in, Wishlist, Shopping cart, logo, and search.
  - Welcome heading is present.
  - Featured products are listed. During exploration these included Build your own computer, Apple MacBook Pro, HTC smartphone, and `$25 Virtual Gift Card`.
  - News block is present.
- **Notes:**
  - Shared data: featured products and news can be edited by other visitors until reset.
  - Hourly reset: expect seeded home content after reset; tolerate drift inside the hour.
  - Disconnected stores: do not open admin to confirm home content.

#### NOP-HOME-002

- **Plan area:** NOP-HOME
- **Title:** Category menu lists the main departments
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Read the top category menu.
  2. Hover Computers, Electronics, and Apparel if a submenu appears.
- **Expected results:**
  - Menu includes Computers, Electronics, Apparel, Digital downloads, Books, Jewelry, and Gift Cards.
  - Computers submenu includes Desktops, Notebooks, and Software.
  - Electronics submenu includes Camera & photo, Cell phones, and Others.
  - Apparel submenu includes Shoes, Clothing, and Accessories.
- **Notes:**
  - Shared data: category names can change until reset.
  - Hourly reset: re-check names after reset if a later run fails on a missing category.
  - Disconnected stores: category edits in admin must not be used as the oracle for this storefront.

#### NOP-HOME-003

- **Plan area:** NOP-HOME
- **Title:** Footer shows information, customer service, and account links
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Scroll to the footer.
  2. Read Information, Customer service, My account, and newsletter.
- **Expected results:**
  - Information includes Sitemap, Shipping & returns, Privacy notice, Conditions of Use, About us, Contact us.
  - Customer service includes Search, News, Blog, Recently viewed products, Compare products list, New products.
  - My account includes My account, Orders, Addresses, Shopping cart, Wishlist, Apply for vendor account.
  - Newsletter email box and SUBSCRIBE are present.
  - Copyright line is present.
- **Notes:**
  - Shared data: footer topics are shared content.
  - Hourly reset: placeholder topic text returns after reset.
  - Disconnected stores: footer content is storefront-only for this case.

#### NOP-HOME-004

- **Plan area:** NOP-HOME
- **Title:** Logged-in header replaces Register and Log in
- **Status:** Ready
- **Preconditions:** A unique customer from NOP-REGISTER-003 is logged in, inside the same reset hour.
- **Steps:**
  1. Open the storefront home page.
  2. Read the header account links.
- **Expected results:**
  - Header shows My account and Log out.
  - Register and Log in are not shown.
- **Notes:**
  - Shared data: the account exists only in this storefront and this reset hour.
  - Hourly reset: after reset the header returns to Register / Log in.
  - Disconnected stores: this customer must not be looked up in admin.

### NOP-CATALOG — Category listing, sort, paging, filters, grid/list

#### NOP-CATALOG-001

- **Plan area:** NOP-CATALOG
- **Title:** Notebooks listing shows products and listing controls
- **Status:** Ready
- **Preconditions:** Storefront is reachable.
- **Steps:**
  1. Open Computers, then Notebooks (`/notebooks`).
- **Expected results:**
  - Breadcrumb and heading Notebooks are shown.
  - Product tiles are listed. Exploration saw 6 notebooks; treat the count as observational, not fixed.
  - Sort, page size, and Grid/List controls are present.
  - Each tile offers add to cart, compare, and wishlist.
- **Notes:**
  - Shared data: product names, prices, and counts can change.
  - Hourly reset: seeded listing returns after reset.
  - Disconnected stores: do not confirm the listing in admin.

#### NOP-CATALOG-002

- **Plan area:** NOP-CATALOG
- **Title:** Sort by price low to high reorders the listing
- **Status:** Ready
- **Preconditions:** Notebooks listing is open and shows at least two products with prices.
- **Steps:**
  1. Record the first product name and price.
  2. Set sort to Price: Low to High.
  3. Read the visible prices in order.
- **Expected results:**
  - Visible prices are in non-decreasing order.
  - The listing still shows notebook products.
- **Notes:**
  - Shared data: prices can change during the hour.
  - Hourly reset: rerun after reset if prices jump mid-case.
  - Disconnected stores: price oracle is the storefront listing only.

#### NOP-CATALOG-003

- **Plan area:** NOP-CATALOG
- **Title:** Page size and list view change the listing layout
- **Status:** Ready
- **Preconditions:** A category with more products than the smallest page size is open. New products (`/newproducts`) had 2 pages during exploration.
- **Steps:**
  1. Open `/newproducts` or another multi-page listing.
  2. Set page size to the smallest value, then a larger value.
  3. Switch Grid to List, then back to Grid.
- **Expected results:**
  - Smaller page size shows fewer products per page and paging appears when needed.
  - Larger page size shows more products per page.
  - List view and Grid view both render the same products in a different layout.
- **Notes:**
  - Shared data: product counts can change.
  - Hourly reset: paging can change after reset.
  - Disconnected stores: not applicable beyond using storefront URLs only.

#### NOP-CATALOG-004

- **Plan area:** NOP-CATALOG
- **Title:** Manufacturer filter narrows Notebooks
- **Status:** Ready
- **Preconditions:** `/notebooks` shows Filter by manufacturer with Apple and/or HP.
- **Steps:**
  1. Open `/notebooks`.
  2. Apply one manufacturer filter, for example Apple.
- **Expected results:**
  - The listing updates.
  - Remaining products match the selected manufacturer, or the page states that no products match if that manufacturer currently has none.
- **Notes:**
  - Shared data: manufacturer assignment can change.
  - Hourly reset: filters return to the seeded catalog after reset.
  - Disconnected stores: do not set manufacturer in admin to prepare this case.

#### NOP-CATALOG-005

- **Plan area:** NOP-CATALOG
- **Title:** Attribute filter narrows Notebooks
- **Status:** Ready
- **Preconditions:** `/notebooks` shows Filter by attributes such as CPU Type or Memory.
- **Steps:**
  1. Open `/notebooks`.
  2. Select one attribute value, for example Memory 16 GB.
- **Expected results:**
  - The listing updates to products matching that attribute, or shows an empty-result state if none match.
- **Notes:**
  - Shared data: attribute values can change.
  - Hourly reset: seeded attributes return after reset.
  - Disconnected stores: attribute setup in admin is a different store.

### NOP-PDP — Product details, minimum quantity, attributes, gift card, related products

#### NOP-PDP-001

- **Plan area:** NOP-PDP
- **Title:** Apple MacBook Pro details show minimum quantity 2
- **Status:** Ready
- **Preconditions:** Product `/apple-macbook-pro` is published.
- **Steps:**
  1. Open `/apple-macbook-pro`.
  2. Read name, manufacturer, SKU, price, shipping text, quantity, and actions.
- **Expected results:**
  - Product name, Apple manufacturer, SKU, and price are shown.
  - Page states a minimum quantity of 2, and the quantity field defaults to 2.
  - ADD TO CART, wishlist, compare, and Email a friend are present.
  - Description, specification table, and related products are present.
- **Notes:**
  - Shared data: price, SKU, and review count can change.
  - Hourly reset: seeded product returns after reset.
  - Disconnected stores: do not open the admin product record as the oracle.

#### NOP-PDP-002

- **Plan area:** NOP-PDP
- **Title:** Build your own computer requires RAM and HDD
- **Status:** Ready
- **Preconditions:** `/build-your-own-computer` is published.
- **Steps:**
  1. Open `/build-your-own-computer`.
  2. Clear required RAM and HDD if a default is selected, or leave required attributes unselected if the page allows that.
  3. Click ADD TO CART.
  4. Select Processor, RAM, HDD, and OS.
  5. Observe the price, then add to cart.
- **Expected results:**
  - Unselected required attributes show messages such as `Please select RAM` and `Please select HDD`.
  - After valid selections, price updates and the product can be added to the cart.
  - Cart notification appears.
- **Notes:**
  - Shared data: default attribute prices can change.
  - Hourly reset: cart is wiped at reset.
  - Disconnected stores: cart contents are storefront-only.

#### NOP-PDP-003

- **Plan area:** NOP-PDP
- **Title:** Virtual gift card requires recipient details
- **Status:** Ready
- **Preconditions:** `/25-virtual-gift-card` is published.
- **Steps:**
  1. Open `/25-virtual-gift-card`.
  2. Click ADD TO CART with recipient fields empty.
  3. Enter recipient name, recipient email, sender name, and sender email.
  4. Add to cart.
- **Expected results:**
  - Empty submit shows recipient name and recipient email validation.
  - Valid recipient data adds the gift card to the cart.
- **Notes:**
  - Shared data: gift-card product can be edited.
  - Hourly reset: cart is wiped at reset.
  - Disconnected stores: issued gift-card codes are not checked in admin in this case.
  - Redeeming a gift card at checkout is covered as blocked in NOP-CART-008.

#### NOP-PDP-004

- **Plan area:** NOP-PDP
- **Title:** Guest cannot write a product review
- **Status:** Ready
- **Preconditions:** User is logged out. `/apple-macbook-pro` is published.
- **Steps:**
  1. Open `/apple-macbook-pro`.
  2. Look for the review form or the guest review message.
- **Expected results:**
  - Page states that only registered users can write reviews, or the review form is unavailable to the guest.
- **Notes:**
  - Shared data: existing reviews belong to other visitors or seed data.
  - Hourly reset: visitor reviews disappear at reset.
  - Disconnected stores: storefront reviews are not confirmed in admin.

#### NOP-PDP-005

- **Plan area:** NOP-PDP
- **Title:** Add MacBook Pro to cart uses quantity at least 2
- **Status:** Ready
- **Preconditions:** `/apple-macbook-pro` is published. Cart can receive items.
- **Steps:**
  1. Open `/apple-macbook-pro`.
  2. Leave quantity at the default minimum.
  3. Click ADD TO CART.
  4. Open the shopping cart.
- **Expected results:**
  - Notification says the product was added to the shopping cart.
  - Cart line for Apple MacBook Pro has quantity 2 or the current minimum.
- **Notes:**
  - Shared data: another visitor cannot see this cart, but the product itself is shared.
  - Hourly reset: cart is wiped at reset.
  - Disconnected stores: this cart must not be expected in admin Shopping carts.

### NOP-SEARCH — Search, autocomplete, minimum length, no results

#### NOP-SEARCH-001

- **Plan area:** NOP-SEARCH
- **Title:** Search for nike returns matching products
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Enter `nike` in the header search box.
  2. Submit SEARCH.
- **Expected results:**
  - Results page `/search?q=nike` opens.
  - At least one product is listed if Nike products remain in the catalog. Exploration saw 3 results.
- **Notes:**
  - Shared data: result count can change.
  - Hourly reset: seeded Nike products return after reset.
  - Disconnected stores: search is storefront-only.

#### NOP-SEARCH-002

- **Plan area:** NOP-SEARCH
- **Title:** Search autocomplete suggests products
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Type `nike` in the header search box.
  2. Wait for the suggestion list.
- **Expected results:**
  - Autocomplete lists matching products.
- **Notes:**
  - Shared data: suggestions follow the current catalog.
  - Hourly reset: suggestions follow the reset catalog.
  - Disconnected stores: not applicable.

#### NOP-SEARCH-003

- **Plan area:** NOP-SEARCH
- **Title:** Search shorter than 3 characters is rejected
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Search with an empty term.
  2. Search with `ab`.
- **Expected results:**
  - Page shows `Search term minimum length is 3 characters`.
- **Notes:**
  - Shared data: none.
  - Hourly reset: rule should remain after reset.
  - Disconnected stores: not applicable.

#### NOP-SEARCH-004

- **Plan area:** NOP-SEARCH
- **Title:** Search with no match shows the empty-result message
- **Status:** Ready
- **Preconditions:** Storefront home is loaded.
- **Steps:**
  1. Search for `zzzxqq`.
- **Expected results:**
  - Page shows `No products were found that matched your criteria.`
- **Notes:**
  - Shared data: a visitor could theoretically add a product with that name; if a match appears, choose another nonsense term.
  - Hourly reset: nonsense search should stay empty after reset.
  - Disconnected stores: not applicable.

### NOP-CART — Add, update quantity, remove, estimate shipping, terms gate

#### NOP-CART-001

- **Plan area:** NOP-CART
- **Title:** Add HTC smartphone from the product page
- **Status:** Ready
- **Preconditions:** HTC smartphone product page is published. Start from a known cart, preferably empty.
- **Steps:**
  1. Open the HTC smartphone product page.
  2. Add quantity 1 to the cart.
  3. Open `/cart`.
- **Expected results:**
  - Success notification is shown.
  - Cart lists HTC smartphone with quantity 1 and a line total.
  - Header cart count increases.
- **Notes:**
  - Shared data: price can change.
  - Hourly reset: cart is wiped at reset. Cart also persists by cookie until reset.
  - Disconnected stores: this cart is not visible in admin.

#### NOP-CART-002

- **Plan area:** NOP-CART
- **Title:** Cart quantity updates on blur and changes the total
- **Status:** Ready
- **Preconditions:** Cart contains HTC smartphone quantity 1 from NOP-CART-001, same reset hour.
- **Steps:**
  1. Open `/cart`.
  2. Change quantity from 1 to 3.
  3. Leave the quantity field.
- **Expected results:**
  - Line total and cart total update to quantity 3.
  - Update happens without requiring a visible Update button if the demo still auto-updates on blur.
- **Notes:**
  - Shared data: unit price can change; assert the quantity and that the total moved with it.
  - Hourly reset: rerun if the cart empties mid-case.
  - Disconnected stores: not applicable.

#### NOP-CART-003

- **Plan area:** NOP-CART
- **Title:** Remove the last cart item and show the empty cart
- **Status:** Ready
- **Preconditions:** Cart contains at least one item created by this case or NOP-CART-001.
- **Steps:**
  1. Open `/cart`.
  2. Remove each item with the remove control.
- **Expected results:**
  - Cart shows `Your Shopping Cart is empty!`
  - Header cart count is 0.
- **Notes:**
  - Shared data: remove only this browser’s cart.
  - Hourly reset: empty cart is also the post-reset state.
  - Disconnected stores: not applicable.

#### NOP-CART-004

- **Plan area:** NOP-CART
- **Title:** Estimate shipping lists Ground, Next Day Air, and 2nd Day Air
- **Status:** Ready
- **Preconditions:** Cart contains a shippable product such as HTC smartphone.
- **Steps:**
  1. Open `/cart`.
  2. Open Estimate shipping.
  3. Choose a country, state if required, and zip.
  4. Apply or request estimates.
- **Expected results:**
  - Estimate popup or panel opens.
  - Ground, Next Day Air, and 2nd Day Air are listed.
  - During exploration all three were `$0.00`. Assert that a rate is shown; tolerate a non-zero rate if the demo pricing changes.
- **Notes:**
  - Shared data: shipping rates can be changed until reset.
  - Hourly reset: seeded `$0.00` rates were observed after a fresh store.
  - Disconnected stores: do not change shipping in admin to prepare this case.

#### NOP-CART-005

- **Plan area:** NOP-CART
- **Title:** Checkout is blocked until terms of service are accepted
- **Status:** Ready
- **Preconditions:** Cart contains at least one item. Terms checkbox is unchecked.
- **Steps:**
  1. Open `/cart`.
  2. Click CHECKOUT without accepting terms.
- **Expected results:**
  - Modal or message: accept the terms of service before the next step.
  - Checkout does not start.
- **Notes:**
  - Shared data: none beyond the shared cart page.
  - Hourly reset: cart must still contain an item.
  - Disconnected stores: not applicable.

#### NOP-CART-006

- **Plan area:** NOP-CART
- **Title:** Unknown coupon code is rejected
- **Status:** Ready
- **Preconditions:** Cart contains at least one item.
- **Steps:**
  1. Open `/cart`.
  2. Enter discount code `NOTAREALCOUPON`.
  3. Click APPLY COUPON.
- **Expected results:**
  - Cart stays on `/cart`.
  - A coupon error or “not valid” style message is shown.
  - Cart total does not drop because of that code.
- **Notes:**
  - Shared data: another visitor could create a discount; a nonsense code is still the intended input.
  - Hourly reset: discounts return to seed after reset.
  - Disconnected stores: do not create a coupon in admin for this negative case.

#### NOP-CART-007

- **Plan area:** NOP-CART
- **Title:** Gift wrapping can be selected on the cart
- **Status:** Ready
- **Preconditions:** Cart contains at least one item. Gift wrapping dropdown is present.
- **Steps:**
  1. Open `/cart`.
  2. Change gift wrapping from No to Yes.
- **Expected results:**
  - Yes option is selectable.
  - Exploration showed Yes `[+$10.00]`. If the surcharge is present, the cart total increases by that amount.
- **Notes:**
  - Shared data: wrapping price can change.
  - Hourly reset: cart and wrapping choice are wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-CART-008

- **Plan area:** NOP-CART
- **Title:** Redeem a valid coupon or gift card
- **Status:** Blocked
- **Preconditions:** A published valid coupon code or an issued gift-card code would be required.
- **Steps:**
  1. Not executed as a happy path.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: exploration found coupon and gift-card fields, but no published valid code.
  - Hourly reset: even a purchased gift card would be wiped at reset, and checkout does not complete a card payment.
  - Disconnected stores: creating a code in admin would not make it valid on the storefront.
  - Blocked: do not force a redemption happy path. Keep NOP-CART-006 as the supported negative coupon check. Unknown gift-card code may be added later as another negative check if the error text is confirmed.

### NOP-WISHLIST — Wishlist add, update, move to cart

#### NOP-WISHLIST-001

- **Plan area:** NOP-WISHLIST
- **Title:** Add a product to the wishlist
- **Status:** Ready
- **Preconditions:** Storefront is reachable. Wishlist can be empty or leftover in this browser.
- **Steps:**
  1. Open a simple product such as HTC smartphone.
  2. Click Add to wishlist.
  3. Open `/wishlist`.
- **Expected results:**
  - Notification says the product was added to the wishlist.
  - Wishlist lists the product with SKU, price, and quantity.
  - Header wishlist count increases.
- **Notes:**
  - Shared data: wishlist is cookie-based for this browser.
  - Hourly reset: wishlist is wiped at reset.
  - Disconnected stores: wishlist is not checked in admin.

#### NOP-WISHLIST-002

- **Plan area:** NOP-WISHLIST
- **Title:** Move a wishlist item to the cart
- **Status:** Ready
- **Preconditions:** Wishlist contains the product from NOP-WISHLIST-001, same reset hour.
- **Steps:**
  1. Open `/wishlist`.
  2. Select the product’s add-to-cart checkbox.
  3. Click ADD TO CART.
  4. Open `/cart`.
- **Expected results:**
  - Product appears in the shopping cart.
- **Notes:**
  - Shared data: same browser only.
  - Hourly reset: both lists are wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-WISHLIST-003

- **Plan area:** NOP-WISHLIST
- **Title:** Update wishlist quantity
- **Status:** Ready
- **Preconditions:** Wishlist contains at least one product.
- **Steps:**
  1. Open `/wishlist`.
  2. Change quantity to 2.
  3. Click UPDATE WISHLIST.
- **Expected results:**
  - Wishlist shows quantity 2 and an updated line total.
- **Notes:**
  - Shared data: same browser only.
  - Hourly reset: wishlist is wiped at reset.
  - Disconnected stores: not applicable.

### NOP-COMPARE — Compare list add, remove, clear

#### NOP-COMPARE-001

- **Plan area:** NOP-COMPARE
- **Title:** Compare two products
- **Status:** Ready
- **Preconditions:** Two comparable products are published, for example HTC smartphone and Apple MacBook Pro.
- **Steps:**
  1. Add the first product to the compare list.
  2. Add the second product to the compare list.
  3. Open `/compareproducts`.
- **Expected results:**
  - Notification appears after each add.
  - Compare page lists both products with name and price.
- **Notes:**
  - Shared data: compare list is for this browser.
  - Hourly reset: compare list is wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-COMPARE-002

- **Plan area:** NOP-COMPARE
- **Title:** Remove one compared product and clear the list
- **Status:** Ready
- **Preconditions:** Compare list contains two products from NOP-COMPARE-001.
- **Steps:**
  1. Remove one product.
  2. Click CLEAR LIST.
- **Expected results:**
  - After remove, one product remains.
  - After clear, the compare list is empty.
- **Notes:**
  - Shared data: same browser only.
  - Hourly reset: list is wiped at reset.
  - Disconnected stores: not applicable.

### NOP-REGISTER — Registration validation and successful sign-up

#### NOP-REGISTER-001

- **Plan area:** NOP-REGISTER
- **Title:** Empty registration shows required-field messages
- **Status:** Ready
- **Preconditions:** User is logged out. Open `/register`.
- **Steps:**
  1. Submit REGISTER with required fields empty.
- **Expected results:**
  - Messages include first name, last name, email, and password required.
  - User stays on the register page and is not logged in.
- **Notes:**
  - Shared data: none.
  - Hourly reset: form rules should remain.
  - Disconnected stores: registration is storefront-only.
  - Exploration saw one flaky first submit after earlier validation errors. If the first click does nothing, reload `/register` and retry once.

#### NOP-REGISTER-002

- **Plan area:** NOP-REGISTER
- **Title:** Invalid email, short password, and password mismatch are rejected
- **Status:** Ready
- **Preconditions:** User is logged out. Open `/register`.
- **Steps:**
  1. Enter first name, last name, email `not-an-email`, password `Test@12345`, confirm `Test@12345`, and submit.
  2. Correct the email, set password `123`, confirm `123`, and submit.
  3. Set password `Test@12345`, confirm `Test@99999`, and submit.
- **Expected results:**
  - Invalid email shows `Please enter a valid email address.`
  - Short password shows the 6 to 64 character rule.
  - Mismatch shows that password and confirmation do not match.
  - No account is created.
- **Notes:**
  - Shared data: none.
  - Hourly reset: rules should remain.
  - Disconnected stores: not applicable.

#### NOP-REGISTER-003

- **Plan area:** NOP-REGISTER
- **Title:** Register a unique customer and land logged in
- **Status:** Ready
- **Preconditions:** User is logged out. Unique email is unused in this reset hour.
- **Steps:**
  1. Open `/register`.
  2. Enter first name, last name, unique email, password `Test@12345`, and matching confirmation.
  3. Submit REGISTER.
  4. Click CONTINUE if the result page is shown.
- **Expected results:**
  - Result page says registration completed.
  - No email confirmation is required.
  - Header shows My account and Log out.
- **Notes:**
  - Shared data: the email must be unique for this hour. Newsletter is pre-ticked; leave it or untick it, and do not assert a mailbox.
  - Hourly reset: the account disappears at reset. The same email can be registered again afterwards.
  - Disconnected stores: this customer must not appear in admin Customers.

#### NOP-REGISTER-004

- **Plan area:** NOP-REGISTER
- **Title:** Duplicate email in the same reset hour is rejected
- **Status:** Ready
- **Preconditions:** NOP-REGISTER-003 succeeded in the current hour. User is logged out.
- **Steps:**
  1. Open `/register`.
  2. Register again with the same email and a valid password.
- **Expected results:**
  - Registration does not succeed.
  - An error indicates the email is already in use, or the user is not created a second time.
- **Notes:**
  - Shared data: another visitor is unlikely to own this unique email, but if the email is already taken at the start of NOP-REGISTER-003, generate a new one.
  - Hourly reset: after reset the same email becomes available again; this case must run in the same hour as NOP-REGISTER-003.
  - Disconnected stores: not applicable.

### NOP-LOGIN — Customer login, invalid login, logout, post-reset unknown account

#### NOP-LOGIN-001

- **Plan area:** NOP-LOGIN
- **Title:** Registered customer can log in
- **Status:** Ready
- **Preconditions:** Unique customer from NOP-REGISTER-003 exists in this reset hour. User is logged out.
- **Steps:**
  1. Open `/login`.
  2. Enter the customer email and password.
  3. Click LOG IN.
- **Expected results:**
  - User is logged in.
  - Header shows My account and Log out.
- **Notes:**
  - Shared data: use only the case-owned account.
  - Hourly reset: login fails after reset; see NOP-LOGIN-004.
  - Disconnected stores: storefront login is not admin login.

#### NOP-LOGIN-002

- **Plan area:** NOP-LOGIN
- **Title:** Wrong password is rejected
- **Status:** Ready
- **Preconditions:** Unique customer exists in this reset hour. User is logged out.
- **Steps:**
  1. Open `/login`.
  2. Enter the customer email and a wrong password.
  3. Click LOG IN.
- **Expected results:**
  - Login fails.
  - Message includes `The credentials provided are incorrect`.
  - User remains logged out.
- **Notes:**
  - Shared data: do not lock or alter other accounts.
  - Hourly reset: if the account was wiped, the page may show `No customer account found` instead; that is NOP-LOGIN-004, not a failure of this case. Re-register and retry.
  - Disconnected stores: not applicable.

#### NOP-LOGIN-003

- **Plan area:** NOP-LOGIN
- **Title:** Logout returns the guest header
- **Status:** Ready
- **Preconditions:** Customer is logged in.
- **Steps:**
  1. Click Log out.
  2. Open `/customer/info`.
- **Expected results:**
  - Header shows Register and Log in.
  - Account page redirects to login or otherwise requires authentication.
- **Notes:**
  - Shared data: none.
  - Hourly reset: logout is independent of reset.
  - Disconnected stores: not applicable.

#### NOP-LOGIN-004

- **Plan area:** NOP-LOGIN
- **Title:** Unknown or reset account cannot log in
- **Status:** Ready
- **Preconditions:** User is logged out. Use an email that is not registered in the current hour, for example `qa.nop.unknown@example.com`, or the previous hour’s email after a reset.
- **Steps:**
  1. Open `/login`.
  2. Enter the unknown email and any password.
  3. Click LOG IN.
- **Expected results:**
  - Login fails.
  - Exploration after reset showed `No customer account found`. A never-registered email should fail in the same way or with the incorrect-credentials message. Record the actual message.
- **Notes:**
  - Shared data: do not use a seeded customer password; none is published for storefront customers.
  - Hourly reset: this is the observed post-reset login result for a wiped account.
  - Disconnected stores: not applicable.

#### NOP-LOGIN-005

- **Plan area:** NOP-LOGIN
- **Title:** Forgot-password email delivery
- **Status:** Blocked
- **Preconditions:** A mailbox that can receive the reset message would be required.
- **Steps:**
  1. Open `/passwordrecovery` only to confirm the form exists, if a later limited check is wanted.
  2. Do not treat email receipt as a pass condition.
- **Expected results:**
  - Form presence may be noted: email field and text that a reset link will be sent.
  - Receipt of the email is not asserted.
- **Notes:**
  - Shared data: submitting a real customer email could send mail to an address the suite does not own.
  - Hourly reset: accounts disappear hourly, so recovery is unstable even with a mailbox.
  - Disconnected stores: not applicable.
  - Blocked: no test inbox is in scope. Do not force a happy-path password reset.

### NOP-ACCOUNT — My account pages and address book

#### NOP-ACCOUNT-001

- **Plan area:** NOP-ACCOUNT
- **Title:** Customer info shows the registered name and email
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in, same reset hour.
- **Steps:**
  1. Open My account, then Customer info (`/customer/info`).
- **Expected results:**
  - First name, last name, and email match the registration data.
  - Account menu lists Customer info, Addresses, Orders, Downloadable products, Back in stock subscriptions, Reward points, Change password, and My product reviews. Recurring payments may also appear.
- **Notes:**
  - Shared data: use only the case-owned account.
  - Hourly reset: account pages redirect to login after reset.
  - Disconnected stores: do not look up this customer in admin.

#### NOP-ACCOUNT-002

- **Plan area:** NOP-ACCOUNT
- **Title:** Add an address to the address book
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in. Addresses may be empty.
- **Steps:**
  1. Open `/customer/addresses`.
  2. Click ADD NEW.
  3. Enter required address fields for a US address, for example New York, NY, 10001, with a phone number.
  4. Save.
- **Expected results:**
  - Address is listed on `/customer/addresses`.
- **Notes:**
  - Shared data: address book belongs to this account only.
  - Hourly reset: addresses are wiped at reset. Checkout also saves the billing address.
  - Disconnected stores: not applicable.

#### NOP-ACCOUNT-003

- **Plan area:** NOP-ACCOUNT
- **Title:** Downloadable products page is empty for a new customer
- **Status:** Ready
- **Preconditions:** Newly registered customer is logged in and has placed no downloadable order.
- **Steps:**
  1. Open `/customer/downloadableproducts`.
- **Expected results:**
  - Page states that there are no downloadable products.
- **Notes:**
  - Shared data: none for a new account.
  - Hourly reset: page requires a live account.
  - Disconnected stores: not applicable.
  - Completing a digital-download purchase and then downloading the file is not covered as a happy path here; payment completion for digital goods was not confirmed beyond Check / Money Order for a physical product.

#### NOP-ACCOUNT-004

- **Plan area:** NOP-ACCOUNT
- **Title:** Reward points start at zero
- **Status:** Ready
- **Preconditions:** Newly registered customer is logged in.
- **Steps:**
  1. Open `/rewardpoints/history`.
- **Expected results:**
  - Current balance is 0 reward points.
- **Notes:**
  - Shared data: none for a new account.
  - Hourly reset: account is wiped at reset.
  - Disconnected stores: not applicable.
  - A completed Check / Money Order stayed Pending during exploration, and points remained 0. Do not expect points to post from a pending order.

#### NOP-ACCOUNT-005

- **Plan area:** NOP-ACCOUNT
- **Title:** Change password for the case-owned customer
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in. Current password is known.
- **Steps:**
  1. Open `/customer/changepassword`.
  2. Submit with empty fields and record validation.
  3. Enter the current password, a new valid password, and matching confirmation.
  4. Save.
  5. Log out and log in with the new password.
- **Expected results:**
  - Empty submit is rejected.
  - Password change succeeds.
  - Login works with the new password and fails with the old password.
- **Notes:**
  - Shared data: change only the case-owned storefront customer. Never change the admin password.
  - Hourly reset: the account and new password disappear at reset.
  - Disconnected stores: not applicable.

#### NOP-ACCOUNT-006

- **Plan area:** NOP-ACCOUNT
- **Title:** Back in stock subscriptions page opens
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in.
- **Steps:**
  1. Open `/backinstocksubscriptions/manage`.
- **Expected results:**
  - Page loads for the logged-in customer.
  - Empty state is acceptable.
- **Notes:**
  - Shared data: subscriptions belong to this account.
  - Hourly reset: account is wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-ACCOUNT-007

- **Plan area:** NOP-ACCOUNT
- **Title:** Forum subscriptions
- **Status:** Blocked
- **Preconditions:** Forums would need to be enabled on the storefront.
- **Steps:**
  1. Not executed as a happy path.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: exploration found `/customer/forumsubscriptions` returns 404 and `/boards` redirects home.
  - Hourly reset: forums stayed disabled.
  - Disconnected stores: enabling forums in admin would not enable them on this storefront.
  - Blocked: forums are not enabled on the storefront demo.

#### NOP-ACCOUNT-008

- **Plan area:** NOP-ACCOUNT
- **Title:** Return request history page opens for a logged-in customer
- **Status:** Limited
- **Preconditions:** Case-owned customer is logged in.
- **Steps:**
  1. Open `/returnrequest/history`.
- **Expected results:**
  - Page loads. Empty history is acceptable for a new customer.
- **Notes:**
  - Shared data: returns belong to this account.
  - Hourly reset: account and orders are wiped at reset.
  - Disconnected stores: admin return requests are a different store.
  - Limited: submitting a return needs a shipped order. Exploration did not complete shipping. Do not force a return-submit happy path until a shippable completed order exists in the same hour.

### NOP-CHECKOUT-GUEST — Guest checkout path

#### NOP-CHECKOUT-GUEST-001

- **Plan area:** NOP-CHECKOUT-GUEST
- **Title:** Logged-out checkout offers guest, register, and login
- **Status:** Ready
- **Preconditions:** User is logged out. Cart contains a shippable item. Terms can be accepted.
- **Steps:**
  1. Open `/cart`.
  2. Accept terms of service.
  3. Click CHECKOUT.
- **Expected results:**
  - Page `/login/checkoutasguest?returnUrl=%2Fcart` or equivalent is shown.
  - CHECKOUT AS GUEST, REGISTER, and a login form are present.
- **Notes:**
  - Shared data: cart is this browser only.
  - Hourly reset: cart must still exist.
  - Disconnected stores: not applicable.

#### NOP-CHECKOUT-GUEST-002

- **Plan area:** NOP-CHECKOUT-GUEST
- **Title:** Complete guest checkout with Check / Money Order
- **Status:** Ready
- **Preconditions:** NOP-CHECKOUT-GUEST-001 reached the guest choice page. Use unique guest billing data.
- **Steps:**
  1. Click CHECKOUT AS GUEST.
  2. Complete billing address with required fields.
  3. Keep ship to the same address, or complete shipping address.
  4. Choose a shipping method.
  5. Choose Check / Money Order.
  6. Continue through payment information and confirm the order.
- **Expected results:**
  - One-page checkout opens at billing.
  - Order completes with a thank-you message and an order number.
  - No card data is requested on the Check / Money Order path.
- **Notes:**
  - Shared data: guest order number is whatever the storefront assigns in this hour. Exploration’s registered order was `#6`; do not hard-code that number.
  - Hourly reset: guest order is wiped at reset. Guest checkout was started but not finished during exploration; this case is still Ready because the UI path is present and registered Check / Money Order checkout succeeded.
  - Disconnected stores: this order must not be expected in admin Orders.

### NOP-CHECKOUT-ORDER — Registered one-page checkout with Check / Money Order

#### NOP-CHECKOUT-ORDER-001

- **Plan area:** NOP-CHECKOUT-ORDER
- **Title:** Registered customer places an order with Check / Money Order
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in. Cart contains HTC smartphone or another shippable product. Same reset hour.
- **Steps:**
  1. Open `/cart`, accept terms, and CHECKOUT.
  2. Complete or confirm billing address.
  3. Confirm shipping address.
  4. Select Ground or another listed method.
  5. Select Check / Money Order.
  6. Continue and confirm the order.
- **Expected results:**
  - Checkout shows billing, shipping, shipping method, payment method, payment information, and confirm.
  - Payment methods include Check / Money Order and Credit Card.
  - Thank-you page says the order was processed and shows an order number.
- **Notes:**
  - Shared data: record the assigned order number for later order cases.
  - Hourly reset: finish this case and the dependent order cases in the same hour.
  - Disconnected stores: do not open admin to confirm the order.
  - Exploration completed this path: status Pending, tax `$0.00`, shipping `$0.00`. Tolerate different tax or shipping if the demo changes, but still require a successful order number.

#### NOP-CHECKOUT-ORDER-002

- **Plan area:** NOP-CHECKOUT-ORDER
- **Title:** Billing address required fields are enforced
- **Status:** Ready
- **Preconditions:** Logged-in customer has a cart with items and has started checkout. Use a new address if a saved address would skip the empty form.
- **Steps:**
  1. Start checkout.
  2. Choose New Address if a saved address is shown.
  3. Continue with required billing fields empty.
- **Expected results:**
  - Checkout stays on billing.
  - Required-field messages appear for the empty mandatory fields.
- **Notes:**
  - Shared data: do not edit another customer’s address.
  - Hourly reset: restart if the session or cart is wiped.
  - Disconnected stores: not applicable.

#### NOP-CHECKOUT-ORDER-003

- **Plan area:** NOP-CHECKOUT-ORDER
- **Title:** Shipping method step lists the demo methods
- **Status:** Ready
- **Preconditions:** Logged-in customer has reached the shipping method step with a shippable cart.
- **Steps:**
  1. Complete billing and shipping address.
  2. Read the shipping methods.
- **Expected results:**
  - Ground, Next Day Air, and 2nd Day Air are listed.
  - A rate is shown for each method.
- **Notes:**
  - Shared data: rates can change.
  - Hourly reset: restart if checkout is interrupted by reset.
  - Disconnected stores: not applicable.

### NOP-CHECKOUT-CARD — Credit Card form validation only

#### NOP-CHECKOUT-CARD-001

- **Plan area:** NOP-CHECKOUT-CARD
- **Title:** Empty credit-card form shows validation and does not place an order
- **Status:** Ready
- **Preconditions:** Checkout has reached payment method. Cart contains items. User will not enter a real card.
- **Steps:**
  1. Select Credit Card.
  2. Continue to payment information.
  3. Submit the card form with cardholder name, number, and code empty.
- **Expected results:**
  - Card form shows card type, cardholder name, card number, expiration, and card code.
  - Empty submit shows messages such as enter cardholder name, wrong card number, wrong card code, and card is expired.
  - No thank-you page and no order number.
- **Notes:**
  - Shared data: none.
  - Hourly reset: cart and checkout session must still be valid.
  - Disconnected stores: not applicable.
  - Do not type a real or stolen card number. Dummy numbers are unnecessary for this empty-form case.

#### NOP-CHECKOUT-CARD-002

- **Plan area:** NOP-CHECKOUT-CARD
- **Title:** Complete checkout with a credit card payment
- **Status:** Blocked
- **Preconditions:** A real or officially published test card that the demo gateway accepts would be required.
- **Steps:**
  1. Not executed.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: card payment could create a real charge or a gateway transaction.
  - Hourly reset: irrelevant because the path is blocked.
  - Disconnected stores: not applicable.
  - Blocked: plan forbids real payment capture. Use NOP-CHECKOUT-ORDER-001 for a completed order.

### NOP-ORDERS — Order history, details, re-order

#### NOP-ORDERS-001

- **Plan area:** NOP-ORDERS
- **Title:** Order history lists the case-owned order
- **Status:** Ready
- **Preconditions:** NOP-CHECKOUT-ORDER-001 succeeded in this reset hour. Customer is logged in.
- **Steps:**
  1. Open `/order/history`.
- **Expected results:**
  - The order number from checkout is listed.
  - Status, date, and total are shown. Exploration saw Pending for a new Check / Money Order.
- **Notes:**
  - Shared data: assert only this customer’s order number.
  - Hourly reset: history is empty after reset and re-login or re-register.
  - Disconnected stores: this order is not an admin order.

#### NOP-ORDERS-002

- **Plan area:** NOP-ORDERS
- **Title:** Order details show items, payment, and shipping state
- **Status:** Ready
- **Preconditions:** Case-owned order exists in this hour.
- **Steps:**
  1. Open order history.
  2. Open the case-owned order details.
- **Expected results:**
  - Details show the ordered product, totals, payment method Check / Money Order, and shipping status such as Not yet shipped.
  - Print, PDF Invoice, and Re-order are present. Cancel order is present while the order is still cancellable.
- **Notes:**
  - Shared data: open only the case-owned order.
  - Hourly reset: details URL will fail after reset.
  - Disconnected stores: not applicable.

#### NOP-ORDERS-003

- **Plan area:** NOP-ORDERS
- **Title:** Re-order puts the same product back in the cart
- **Status:** Ready
- **Preconditions:** Case-owned order details are open. Product is still published.
- **Steps:**
  1. Click Re-order.
  2. Open `/cart`.
- **Expected results:**
  - Cart contains the product from the order.
- **Notes:**
  - Shared data: if the product was unpublished by a visitor, record the failure and retry after reset.
  - Hourly reset: order and cart are wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-ORDERS-004

- **Plan area:** NOP-ORDERS
- **Title:** Cancel the case-owned pending order
- **Status:** Ready
- **Preconditions:** Case-owned order is still Pending and Cancel order is available. Same reset hour as checkout.
- **Steps:**
  1. Open the case-owned order details.
  2. Click Cancel order and confirm if asked.
- **Expected results:**
  - Order is cancelled or the cancel request is accepted.
  - Order history reflects the cancelled state.
- **Notes:**
  - Shared data: cancel only the order this case created.
  - Hourly reset: cancel must happen in the same hour as the order.
  - Disconnected stores: do not cancel admin seeded orders.

#### NOP-ORDERS-005

- **Plan area:** NOP-ORDERS
- **Title:** PDF invoice can be requested for the case-owned order
- **Status:** Limited
- **Preconditions:** Case-owned order details are open.
- **Steps:**
  1. Click PDF Invoice.
- **Expected results:**
  - A PDF download or invoice view starts.
- **Notes:**
  - Shared data: use only the case-owned order.
  - Hourly reset: order must still exist.
  - Disconnected stores: not applicable.
  - Limited: file contents are not fully specified here. Assert that the invoice action responds; do not require a particular PDF layout.

### NOP-CURRENCY — US Dollar / Euro switch

#### NOP-CURRENCY-001

- **Plan area:** NOP-CURRENCY
- **Title:** Switch storefront currency to Euro
- **Status:** Ready
- **Preconditions:** Storefront home is loaded. Currency is US Dollar.
- **Steps:**
  1. Open a priced product or the home featured products.
  2. Change the header currency to Euro.
- **Expected results:**
  - Prices display with a euro symbol.
  - Exploration saw values such as `€1548.00` without a thousands separator. Assert the euro symbol; tolerate format drift.
- **Notes:**
  - Shared data: exchange rates can change.
  - Hourly reset: currency may return to US Dollar after reset.
  - Disconnected stores: admin currency list is a different store and includes more currencies than the storefront switcher.

#### NOP-CURRENCY-002

- **Plan area:** NOP-CURRENCY
- **Title:** Switch storefront currency back to US Dollar
- **Status:** Ready
- **Preconditions:** NOP-CURRENCY-001 set Euro.
- **Steps:**
  1. Change the header currency to US Dollar.
- **Expected results:**
  - Prices display with `$`.
- **Notes:**
  - Shared data: same as NOP-CURRENCY-001.
  - Hourly reset: same as NOP-CURRENCY-001.
  - Disconnected stores: not applicable.

### NOP-REVIEW — Product reviews for a registered customer

#### NOP-REVIEW-001

- **Plan area:** NOP-REVIEW
- **Title:** Registered customer sees required review validation
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in. Product page is open.
- **Steps:**
  1. Open `/apple-macbook-pro` or another reviewed product.
  2. Open Add your review.
  3. Submit with title and text empty.
- **Expected results:**
  - Messages include `Review title is required.` and `Review text is required.`
- **Notes:**
  - Shared data: existing reviews are shared.
  - Hourly reset: form remains after reset only if the customer registers again.
  - Disconnected stores: not applicable.

#### NOP-REVIEW-002

- **Plan area:** NOP-REVIEW
- **Title:** Registered customer can publish a unique review
- **Status:** Ready
- **Preconditions:** Case-owned customer is logged in, same reset hour.
- **Steps:**
  1. Open the product review form.
  2. Enter a unique title, unique text, and a rating.
  3. Submit the review.
- **Expected results:**
  - Review is accepted.
  - The unique review title or text is visible on the product page.
- **Notes:**
  - Shared data: use a unique title so another visitor’s review is not mistaken for this one.
  - Hourly reset: the review is wiped at reset.
  - Disconnected stores: do not look for this review in admin Product reviews.
  - After reset, the header review count can stay stale while the listed reviews change. Assert the visible unique review text, not only the header count.

#### NOP-REVIEW-003

- **Plan area:** NOP-REVIEW
- **Title:** My product reviews lists the submitted review
- **Status:** Ready
- **Preconditions:** NOP-REVIEW-002 succeeded in this hour. Customer is still logged in.
- **Steps:**
  1. Open My account, then My product reviews.
- **Expected results:**
  - The unique review is listed.
- **Notes:**
  - Shared data: list belongs to this account.
  - Hourly reset: list is wiped with the account.
  - Disconnected stores: not applicable.

### NOP-CONTENT — Sitemap, news, blog, contact, newsletter, vendor apply, recently viewed

#### NOP-CONTENT-001

- **Plan area:** NOP-CONTENT
- **Title:** Sitemap lists categories and manufacturers
- **Status:** Ready
- **Preconditions:** Storefront is reachable.
- **Steps:**
  1. Open `/sitemap`.
- **Expected results:**
  - Sitemap shows general links, categories, and manufacturers.
- **Notes:**
  - Shared data: sitemap follows the current catalog.
  - Hourly reset: seeded sitemap returns after reset.
  - Disconnected stores: not applicable.

#### NOP-CONTENT-002

- **Plan area:** NOP-CONTENT
- **Title:** News and blog pages open
- **Status:** Ready
- **Preconditions:** Storefront is reachable.
- **Steps:**
  1. Open `/news`.
  2. Open `/blog`.
- **Expected results:**
  - News page lists news items or an empty news state.
  - Blog page lists posts or an empty blog state. Exploration saw a blog post about growing e-commerce.
- **Notes:**
  - Shared data: visitors can comment or add content until reset.
  - Hourly reset: seeded news and blog return after reset.
  - Disconnected stores: admin news and blog are a different store.

#### NOP-CONTENT-003

- **Plan area:** NOP-CONTENT
- **Title:** Contact us required fields are enforced
- **Status:** Limited
- **Preconditions:** Open `/contactus`.
- **Steps:**
  1. Submit the form empty.
  2. Do not assert that a message was emailed.
- **Expected results:**
  - Name, email, and enquiry validation appears.
  - Form remains available.
- **Notes:**
  - Shared data: successful submit would send mail from a shared demo.
  - Hourly reset: form remains.
  - Disconnected stores: not applicable.
  - Limited: successful send is blocked without a mailbox. This case covers validation only.

#### NOP-CONTENT-004

- **Plan area:** NOP-CONTENT
- **Title:** Newsletter subscribe success
- **Status:** Blocked
- **Preconditions:** A mailbox and a confirmed subscription result would be required.
- **Steps:**
  1. Not executed as a happy path.
- **Expected results:**
  - Newsletter box presence is already covered by NOP-HOME-003.
  - Subscription success is not asserted.
- **Notes:**
  - Shared data: submitting a real address writes to a shared subscriber list until reset.
  - Hourly reset: subscribers are wiped hourly.
  - Disconnected stores: admin newsletter subscribers will not show a storefront subscribe.
  - Blocked: no test inbox, and success cannot be confirmed from the UI alone with confidence.

#### NOP-CONTENT-005

- **Plan area:** NOP-CONTENT
- **Title:** Email a friend required fields are enforced
- **Status:** Limited
- **Preconditions:** A product page with Email a friend is open.
- **Steps:**
  1. Open Email a friend.
  2. Submit with friend email and your email empty.
  3. Do not assert that mail was sent.
- **Expected results:**
  - Required email validation appears.
- **Notes:**
  - Shared data: a successful send uses the shared demo mail setup.
  - Hourly reset: form remains.
  - Disconnected stores: not applicable.
  - Limited: delivery is blocked without a mailbox.

#### NOP-CONTENT-006

- **Plan area:** NOP-CONTENT
- **Title:** Vendor apply form shows required fields
- **Status:** Limited
- **Preconditions:** Open `/vendor/apply`.
- **Steps:**
  1. Submit empty.
  2. Do not complete a real vendor application unless a later case owns unique vendor data and accepts that admin will not show it.
- **Expected results:**
  - Vendor name and email validation appears.
- **Notes:**
  - Shared data: a submitted vendor request stays on the storefront until reset.
  - Hourly reset: request is wiped at reset.
  - Disconnected stores: storefront vendor apply will not appear in admin Vendors.
  - Limited: happy-path vendor approval is out of reach because the stores are disconnected and admin must not be used as the oracle.

#### NOP-CONTENT-007

- **Plan area:** NOP-CONTENT
- **Title:** Recently viewed products lists a product opened in this session
- **Status:** Ready
- **Preconditions:** Browser has opened at least one product page in this session.
- **Steps:**
  1. Open a product such as HTC smartphone.
  2. Open `/recentlyviewedproducts`.
- **Expected results:**
  - The opened product is listed.
- **Notes:**
  - Shared data: recently viewed is for this browser.
  - Hourly reset: list is wiped at reset.
  - Disconnected stores: not applicable.

#### NOP-CONTENT-008

- **Plan area:** NOP-CONTENT
- **Title:** About, shipping, privacy, and conditions pages open
- **Status:** Ready
- **Preconditions:** Storefront is reachable.
- **Steps:**
  1. Open About us, Shipping & returns, Privacy notice, and Conditions of Use from the footer.
- **Expected results:**
  - Each page loads and shows a heading.
  - Placeholder text is acceptable on this demo.
- **Notes:**
  - Shared data: topic text can be edited until reset.
  - Hourly reset: placeholder text returns after reset.
  - Disconnected stores: editing these topics in admin will not change this storefront.

#### NOP-CONTENT-009

- **Plan area:** NOP-CONTENT
- **Title:** New products page opens
- **Status:** Ready
- **Preconditions:** Storefront is reachable.
- **Steps:**
  1. Open `/newproducts`.
- **Expected results:**
  - New products listing loads.
- **Notes:**
  - Shared data: product set can change.
  - Hourly reset: seeded new products return after reset.
  - Disconnected stores: not applicable.

#### NOP-CONTENT-010

- **Plan area:** NOP-CONTENT
- **Title:** Storefront forums
- **Status:** Blocked
- **Preconditions:** Forums would need to be enabled.
- **Steps:**
  1. Not executed as a happy path.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: `/boards` redirected home during exploration.
  - Hourly reset: forums stayed off.
  - Disconnected stores: admin Forums is a different store.
  - Blocked: storefront forums are not enabled.

### NOP-ADMIN-AUTH — Admin login, invalid login, logout

#### NOP-ADMIN-AUTH-001

- **Plan area:** NOP-ADMIN-AUTH
- **Title:** Admin login page shows the published credentials
- **Status:** Ready
- **Preconditions:** Open `https://admin-demo.nopcommerce.com/login`.
- **Steps:**
  1. Read the login form and Defaults for admin area.
- **Expected results:**
  - Heading includes Admin area demo.
  - Email and password fields are present, and exploration found them pre-filled.
  - Page lists admin email `admin@yourstore.com` and admin password `admin`.
- **Notes:**
  - Shared data: credentials are public.
  - Hourly reset: credentials remained valid after reset during exploration.
  - Disconnected stores: these credentials are for admin only, not the storefront.

#### NOP-ADMIN-AUTH-002

- **Plan area:** NOP-ADMIN-AUTH
- **Title:** Admin can log in with the published credentials
- **Status:** Ready
- **Preconditions:** Admin login page is open. User is logged out of admin.
- **Steps:**
  1. Enter `admin@yourstore.com` and `admin` if the fields are not already filled.
  2. Click LOG IN.
- **Expected results:**
  - Admin dashboard opens.
  - Signed-in name John Smith is shown.
- **Notes:**
  - Shared data: other visitors use the same admin account.
  - Hourly reset: login still works after reset.
  - Disconnected stores: this login does not sign the user into the storefront.

#### NOP-ADMIN-AUTH-003

- **Plan area:** NOP-ADMIN-AUTH
- **Title:** Wrong admin password is rejected
- **Status:** Ready
- **Preconditions:** Admin login page is open.
- **Steps:**
  1. Enter `admin@yourstore.com` and a wrong password.
  2. Click LOG IN.
- **Expected results:**
  - Login fails.
  - Message includes that the credentials provided are incorrect.
- **Notes:**
  - Shared data: do not change the real admin password after this case.
  - Hourly reset: same credentials after reset.
  - Disconnected stores: not applicable.

#### NOP-ADMIN-AUTH-004

- **Plan area:** NOP-ADMIN-AUTH
- **Title:** Admin logout and protected URL redirect
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Log out.
  2. Open `https://admin-demo.nopcommerce.com/admin/` directly.
- **Expected results:**
  - Logout returns to the login page.
  - Direct admin URL redirects to login with a return URL.
- **Notes:**
  - Shared data: always log out at the end of an admin session.
  - Hourly reset: session may also drop at reset.
  - Disconnected stores: not applicable.

### NOP-ADMIN-DASH — Admin dashboard presence checks

#### NOP-ADMIN-DASH-001

- **Plan area:** NOP-ADMIN-DASH
- **Title:** Dashboard shows statistics and latest orders without fixed counts
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open the admin dashboard.
  2. Read Common statistics, charts, and latest orders.
- **Expected results:**
  - Dashboard heading is present.
  - Common statistics, order information, and latest orders are present.
  - Counts are recorded as observed values, not as a required fixed total.
- **Notes:**
  - Shared data: other visitors change orders and customers until reset. Exploration saw 5 orders and 6 registered customers on a fresh admin store; do not hard-fail if those numbers differ.
  - Hourly reset: dashboard returns toward seed values after reset.
  - Disconnected stores: dashboard order counts must not be compared with storefront orders.

### NOP-ADMIN-CATALOG — Products, categories, manufacturers, reviews, attributes

#### NOP-ADMIN-CATALOG-001

- **Plan area:** NOP-ADMIN-CATALOG
- **Title:** Products list opens and can search by name
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Catalog, Products.
  2. Search for a seeded product name such as `computer` or `HTC` if present.
- **Expected results:**
  - Product list loads with filters and rows.
  - Search returns matching rows or a clear empty result if that name is absent.
- **Notes:**
  - Shared data: do not delete or bulk-edit products.
  - Hourly reset: seeded products return after reset.
  - Disconnected stores: a storefront product name is not proof of the admin catalog, and the reverse is also true. Search admin with names observed in admin.

#### NOP-ADMIN-CATALOG-002

- **Plan area:** NOP-ADMIN-CATALOG
- **Title:** Open a product edit page read-only
- **Status:** Ready
- **Preconditions:** Products list shows at least one product.
- **Steps:**
  1. Open the first available product edit page.
  2. Read Product info and Prices.
  3. Leave without saving.
- **Expected results:**
  - Edit page opens and shows product name, SKU or price fields, and save controls.
  - No save is performed.
- **Notes:**
  - Shared data: saving would change the shared admin catalog.
  - Hourly reset: unsaved view is enough.
  - Disconnected stores: this product is not the storefront product record.

#### NOP-ADMIN-CATALOG-003

- **Plan area:** NOP-ADMIN-CATALOG
- **Title:** Categories and manufacturers lists open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Catalog, Categories.
  2. Open Catalog, Manufacturers.
- **Expected results:**
  - Both lists load and show rows or an empty state.
- **Notes:**
  - Shared data: read only.
  - Hourly reset: seeded lists return after reset.
  - Disconnected stores: do not compare these rows with the storefront menu as a pass/fail equality check.

#### NOP-ADMIN-CATALOG-004

- **Plan area:** NOP-ADMIN-CATALOG
- **Title:** Product reviews, tags, and attributes pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Product reviews.
  2. Open Product tags.
  3. Open Product attributes, Specification attributes, and Checkout attributes.
- **Expected results:**
  - Each page loads.
- **Notes:**
  - Shared data: do not approve, delete, or edit reviews.
  - Hourly reset: lists return toward seed after reset.
  - Disconnected stores: a storefront review from NOP-REVIEW-002 must not be expected here.

### NOP-ADMIN-SALES — Orders, shipments, gift cards, carts

#### NOP-ADMIN-SALES-001

- **Plan area:** NOP-ADMIN-SALES
- **Title:** Orders list and a seeded order detail open read-only
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Sales, Orders.
  2. Open one existing order from the list.
  3. Leave without changing status, cancelling, or refunding.
- **Expected results:**
  - Orders list loads with filters.
  - Order detail opens and shows order information.
- **Notes:**
  - Shared data: do not change seeded or visitor orders.
  - Hourly reset: seeded orders return after reset. Exploration saw orders `#1` to `#5` on a fresh admin store; do not require those exact numbers.
  - Disconnected stores: a storefront order number from NOP-CHECKOUT-ORDER-001 must not be searched for as a required hit.

#### NOP-ADMIN-SALES-002

- **Plan area:** NOP-ADMIN-SALES
- **Title:** Shipments, return requests, gift cards, and carts pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Shipments.
  2. Open Return requests.
  3. Open Gift cards.
  4. Open Shopping carts and wishlists.
- **Expected results:**
  - Each page loads.
- **Notes:**
  - Shared data: carts and online activity include other visitors.
  - Hourly reset: lists return toward seed after reset.
  - Disconnected stores: storefront cart and wishlist from this suite must not be expected here.

#### NOP-ADMIN-SALES-003

- **Plan area:** NOP-ADMIN-SALES
- **Title:** Change status or refund an admin order
- **Status:** Blocked
- **Preconditions:** Would require mutating a shared order.
- **Steps:**
  1. Not executed.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: admin orders are shared until reset.
  - Hourly reset: a mutation would still affect other visitors until the next reset.
  - Disconnected stores: this would also not prove storefront order handling.
  - Blocked: plan keeps admin coverage read-oriented and forbids changing shared sales data.

### NOP-ADMIN-CUSTOMERS — Customers, roles, online customers, vendors

#### NOP-ADMIN-CUSTOMERS-001

- **Plan area:** NOP-ADMIN-CUSTOMERS
- **Title:** Customers list opens
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Customers, Customers.
- **Expected results:**
  - Customer list loads and shows rows.
  - Seeded emails may include addresses at `nopCommerce.com` and `admin@yourstore.com`. Treat the exact set as observational.
- **Notes:**
  - Shared data: do not edit or delete customers.
  - Hourly reset: seeded customers return after reset.
  - Disconnected stores: the storefront email from NOP-REGISTER-003 must not be required in this list.

#### NOP-ADMIN-CUSTOMERS-002

- **Plan area:** NOP-ADMIN-CUSTOMERS
- **Title:** Customer roles, online customers, and vendors pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Customer roles.
  2. Open Online customers.
  3. Open Vendors.
- **Expected results:**
  - Each page loads.
  - Online customers may include other live guests.
- **Notes:**
  - Shared data: online customers reflect real shared traffic.
  - Hourly reset: lists change after reset.
  - Disconnected stores: a storefront guest session is not required to appear here.

#### NOP-ADMIN-CUSTOMERS-003

- **Plan area:** NOP-ADMIN-CUSTOMERS
- **Title:** Activity log and GDPR requests pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Activity log.
  2. Open Activity Types.
  3. Open GDPR requests (log).
- **Expected results:**
  - Each page loads.
- **Notes:**
  - Shared data: logs include other visitors’ actions.
  - Hourly reset: logs return toward seed after reset.
  - Disconnected stores: storefront actions from this suite are not required in these logs.

### NOP-ADMIN-PROMO — Discounts, newsletter, campaigns

#### NOP-ADMIN-PROMO-001

- **Plan area:** NOP-ADMIN-PROMO
- **Title:** Discounts list opens read-only
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Promotions, Discounts.
  2. Do not add, edit, or delete a discount.
- **Expected results:**
  - Discounts list loads. Exploration saw 2 discounts on a fresh store; do not require that count.
- **Notes:**
  - Shared data: discounts are shared.
  - Hourly reset: seeded discounts return after reset.
  - Disconnected stores: an admin discount code is not valid on the storefront.

#### NOP-ADMIN-PROMO-002

- **Plan area:** NOP-ADMIN-PROMO
- **Title:** Affiliates, newsletter subscribers, and campaigns pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Affiliates.
  2. Open Newsletter subscribers.
  3. Open Subscription types.
  4. Open Campaigns.
- **Expected results:**
  - Each page loads.
- **Notes:**
  - Shared data: subscriber lists include other visitors.
  - Hourly reset: lists return toward seed after reset.
  - Disconnected stores: a storefront newsletter attempt must not be expected here.

### NOP-ADMIN-CMS — Topics, news, blog, polls

#### NOP-ADMIN-CMS-001

- **Plan area:** NOP-ADMIN-CMS
- **Title:** Topics list opens read-only
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Content management, Topics (pages).
- **Expected results:**
  - Topics list loads. Exploration saw 12 topics; do not require that count.
- **Notes:**
  - Shared data: do not edit topic text.
  - Hourly reset: seeded topics return after reset.
  - Disconnected stores: admin topic text is not the storefront topic text.

#### NOP-ADMIN-CMS-002

- **Plan area:** NOP-ADMIN-CMS
- **Title:** News, blog, and polls pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open News items and News comments.
  2. Open Blog posts and Blog comments.
  3. Open Polls.
- **Expected results:**
  - Each page loads.
- **Notes:**
  - Shared data: comments are shared.
  - Hourly reset: content returns toward seed after reset.
  - Disconnected stores: storefront news and blog are a different store.

#### NOP-ADMIN-CMS-003

- **Plan area:** NOP-ADMIN-CMS
- **Title:** Admin forums page opens
- **Status:** Limited
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Content management, Forums.
- **Expected results:**
  - Admin forums page loads or shows the current admin forum configuration.
- **Notes:**
  - Shared data: read only.
  - Hourly reset: configuration returns after reset.
  - Disconnected stores: admin forums do not enable storefront forums.
  - Limited: storefront forum use remains blocked under NOP-CONTENT-010.

### NOP-ADMIN-CONFIG — Settings and store configuration, read-only

#### NOP-ADMIN-CONFIG-001

- **Plan area:** NOP-ADMIN-CONFIG
- **Title:** General settings page opens and is not saved
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Configuration, Settings, General settings.
  2. Read the page.
  3. Leave without saving.
- **Expected results:**
  - Settings page loads.
  - No save is performed.
- **Notes:**
  - Shared data: saving would change the shared admin store.
  - Hourly reset: not a reason to save.
  - Disconnected stores: admin settings do not configure the storefront demo.

#### NOP-ADMIN-CONFIG-002

- **Plan area:** NOP-ADMIN-CONFIG
- **Title:** Payment methods, shipping providers, and currencies open read-only
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Payment methods.
  2. Open Shipping providers.
  3. Open Currencies.
- **Expected results:**
  - Payment methods include Check / Money Order and Credit Card.
  - Shipping providers page loads.
  - Currencies page loads.
- **Notes:**
  - Shared data: do not enable, disable, or edit these records.
  - Hourly reset: seeded configuration returns after reset.
  - Disconnected stores: admin currencies can differ from the storefront US Dollar / Euro switcher.

#### NOP-ADMIN-CONFIG-003

- **Plan area:** NOP-ADMIN-CONFIG
- **Title:** Save admin settings or payment configuration
- **Status:** Blocked
- **Preconditions:** Would require changing shared configuration.
- **Steps:**
  1. Not executed.
- **Expected results:**
  - Not asserted.
- **Notes:**
  - Shared data: other visitors use this admin store until reset.
  - Hourly reset: a save would still affect the current hour.
  - Disconnected stores: the change would not be testable on the storefront anyway.
  - Blocked: plan forbids changing shared nopCommerce settings.

### NOP-ADMIN-SYSTEM — System information, log, scheduled tasks

#### NOP-ADMIN-SYSTEM-001

- **Plan area:** NOP-ADMIN-SYSTEM
- **Title:** System information shows nopCommerce version
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open System, System information.
- **Expected results:**
  - Page loads and shows a nopCommerce version. Exploration saw 4.90.4.
  - Operating system and server timezone may also be shown.
- **Notes:**
  - Shared data: version can change if the demo host is upgraded.
  - Hourly reset: version does not depend on hourly data reset.
  - Disconnected stores: version is read from admin only.

#### NOP-ADMIN-SYSTEM-002

- **Plan area:** NOP-ADMIN-SYSTEM
- **Title:** Log and schedule tasks pages open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open System, Log.
  2. Open System, Schedule tasks.
  3. Open Warnings and Message queue if they are in the System menu.
- **Expected results:**
  - Each page loads.
  - No task is run manually.
- **Notes:**
  - Shared data: logs include other visitors.
  - Hourly reset: logs change after reset.
  - Disconnected stores: not applicable.

#### NOP-ADMIN-SYSTEM-003

- **Plan area:** NOP-ADMIN-SYSTEM
- **Title:** Run admin Maintenance actions
- **Status:** Blocked
- **Preconditions:** Maintenance page exists.
- **Steps:**
  1. Opening Maintenance to confirm the page exists is allowed.
  2. Do not delete guest customers, abandoned carts, backups, or sent emails. Do not re-index as part of this suite.
- **Expected results:**
  - Destructive maintenance is not run.
- **Notes:**
  - Shared data: maintenance would delete other visitors’ data.
  - Hourly reset: the published hourly reset already restores the store.
  - Disconnected stores: admin maintenance does not clean the storefront.
  - Blocked: plan forbids admin Maintenance actions.

### NOP-ADMIN-REPORTS — Sales and customer reports

#### NOP-ADMIN-REPORTS-001

- **Plan area:** NOP-ADMIN-REPORTS
- **Title:** Sales summary, low stock, and bestsellers open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Reports, Sales summary.
  2. Open Low stock.
  3. Open Bestsellers.
- **Expected results:**
  - Each report page loads.
  - Figures are observational.
- **Notes:**
  - Shared data: report numbers change with shared orders and stock.
  - Hourly reset: reports return toward seed after reset.
  - Disconnected stores: do not reconcile these figures with storefront orders.

#### NOP-ADMIN-REPORTS-002

- **Plan area:** NOP-ADMIN-REPORTS
- **Title:** Customer reports open
- **Status:** Ready
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Registered customers.
  2. Open customers by order total.
  3. Open customers by number of orders.
- **Expected results:**
  - Each report page loads.
- **Notes:**
  - Shared data: customer counts change until reset.
  - Hourly reset: reports return toward seed after reset.
  - Disconnected stores: storefront registrations are not part of these reports.

#### NOP-ADMIN-REPORTS-003

- **Plan area:** NOP-ADMIN-REPORTS
- **Title:** Power BI report
- **Status:** Limited
- **Preconditions:** Admin is logged in.
- **Steps:**
  1. Open Reports, PowerBI.
- **Expected results:**
  - Page opens or shows that Power BI is not configured.
- **Notes:**
  - Shared data: read only.
  - Hourly reset: configuration returns after reset.
  - Disconnected stores: not applicable.
  - Limited: exploration did not confirm a working Power BI dashboard. Do not require embedded Power BI content.

### NOP-ISOLATION — Storefront data does not appear in admin, and the reverse

#### NOP-ISOLATION-001

- **Plan area:** NOP-ISOLATION
- **Title:** Storefront order does not appear in admin orders
- **Status:** Ready
- **Preconditions:** NOP-CHECKOUT-ORDER-001 created a storefront order in this hour. Admin login is available.
- **Steps:**
  1. Record the storefront order number, customer email, and order total.
  2. Log in to admin.
  3. Open Sales, Orders.
  4. Search or scan for that order number and customer email.
- **Expected results:**
  - Admin does not show the storefront order as a matching new order for that storefront customer email.
  - Admin continues to show its own order list.
- **Notes:**
  - Shared data: admin may contain other visitors’ admin-store orders. The check is that the storefront customer email and storefront order identity are absent.
  - Hourly reset: run both sides in the same hour, before either store resets.
  - Disconnected stores: this is the required isolation check. A match is a failure of the published demo design only if the landing-page note is still true; record the evidence.

#### NOP-ISOLATION-002

- **Plan area:** NOP-ISOLATION
- **Title:** Storefront customer does not appear in admin customers
- **Status:** Ready
- **Preconditions:** NOP-REGISTER-003 created a unique storefront customer in this hour.
- **Steps:**
  1. Log in to admin.
  2. Open Customers.
  3. Search for the unique storefront email.
- **Expected results:**
  - Admin customer search does not find that storefront email.
- **Notes:**
  - Shared data: unique email avoids collision with seeded admin customers.
  - Hourly reset: both accounts and lists reset hourly; search in the same hour as registration.
  - Disconnected stores: required isolation check.

#### NOP-ISOLATION-003

- **Plan area:** NOP-ISOLATION
- **Title:** Admin catalog is not the storefront catalog
- **Status:** Ready
- **Preconditions:** Admin and storefront are both reachable.
- **Steps:**
  1. On the storefront, record one featured product name and price.
  2. In admin, open Products and search for that name.
  3. Do not edit either product.
- **Expected results:**
  - The case records whether the name exists in admin.
  - Pass condition is that the suite does not require the two catalogs to match, and does not use one store to prepare data for the other.
  - If names happen to match because both demos were seeded similarly, that coincidence is allowed. The case fails only if a later step treats one store as the data source for the other.
- **Notes:**
  - Shared data: both catalogs can drift independently until their own resets.
  - Hourly reset: each host resets on its own hourly cycle.
  - Disconnected stores: never create an admin product to make a storefront case pass, and never place a storefront order to make an admin sales case pass.

## 5. Blocked and limited cases

| Id | Status | Why |
| --- | --- | --- |
| NOP-ENTRY-004 | Limited | Fallback when the marketing host is challenged |
| NOP-CART-008 | Blocked | No published valid coupon or gift-card code; admin codes would not work on the storefront |
| NOP-LOGIN-005 | Blocked | Password-reset email cannot be received |
| NOP-ACCOUNT-007 | Blocked | Storefront forums are disabled |
| NOP-ACCOUNT-008 | Limited | Return history can open; return submit needs a shipped order |
| NOP-CHECKOUT-CARD-002 | Blocked | Real card payment is out of scope |
| NOP-ORDERS-005 | Limited | Invoice action can be triggered; PDF layout is not specified |
| NOP-CONTENT-003 | Limited | Contact validation only; send not confirmed |
| NOP-CONTENT-004 | Blocked | Newsletter delivery cannot be confirmed |
| NOP-CONTENT-005 | Limited | Email-a-friend validation only; send not confirmed |
| NOP-CONTENT-006 | Limited | Vendor form validation only; admin cannot approve a storefront vendor |
| NOP-CONTENT-010 | Blocked | Storefront forums are disabled |
| NOP-ADMIN-SALES-003 | Blocked | Changing shared admin orders is not allowed |
| NOP-ADMIN-CMS-003 | Limited | Admin forums page can open; storefront forums stay blocked |
| NOP-ADMIN-CONFIG-003 | Blocked | Saving shared admin settings is not allowed |
| NOP-ADMIN-SYSTEM-003 | Blocked | Admin maintenance actions are not allowed |
| NOP-ADMIN-REPORTS-003 | Limited | Power BI may be unconfigured |

## 6. Suggested execution order

1. NOP-ENTRY, then storefront guest cases that do not need an account: HOME, CATALOG, PDP, SEARCH, CART, WISHLIST, COMPARE, CURRENCY, CONTENT read-only pages.
2. REGISTER, LOGIN, ACCOUNT, REVIEW.
3. CHECKOUT-GUEST, CHECKOUT-ORDER, CHECKOUT-CARD validation, ORDERS.
4. ADMIN-AUTH and all read-only admin areas.
5. ISOLATION, in the same hour as the storefront registration and order.

If a reset happens mid-run, stop dependent cases, re-register, and restart from the broken precondition.
