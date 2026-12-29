# SauceDemo Core functional test cases

**Project:** Playwright / TypeScript  
**Target:** SauceDemo (Swag Labs)  
**Source plan:** `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/docs/saucedemo-functional-test-plan.md`  
**Source plan version:** Draft for review; first exploration 20 December 2026; review observations 26 December 2026  
**Approved Smoke cases:** `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/docs/saucedemo-smoke-test-cases.md`  
**Document status:** Approved  
**Suite covered:** Core only  
**Execution model:** Independent cases. Each case uses a fresh browser context.  
**Case count:** 36  
**Observation date:** 29 December 2026  
**Approval date:** 29 December 2026  
**Next step:** automation when asked. Extended cases are a separate document.

This document specifies the Core functional cases for the public SauceDemo store. Core covers login validation, catalog listing, sorting, product-detail mapping, multi-item cart, checkout validation and recovery, recorded totals, menu, logout, and logged-out access.

Smoke remains the one purchase journey in the approved Smoke cases. These Core cases do not replace that journey.

Automation code, page objects, and execution scripts are out of this document.

## 1. Scope

In scope:

- Login validation and the locked-out account.
- Standard inventory listing, the four sort orders, and product-detail mapping from both the name and the image.
- Multi-item cart, remove, continue shopping, and empty-cart controls.
- Checkout required-field validation, cancellation, and recorded totals for named fixtures.
- Header menu items used on the standard store, logout, Reset App State, and logged-out route refusal.

Out of this document:

- The approved Smoke purchase journey `SD-SMOKE-001` through `SD-SMOKE-007`.
- Extended checks: Dynamic Catalog, problem-account characterization other than `locked_out_user`, and footer checks.
- Empty-cart checkout as a purchase path.
- Whitespace-only checkout fields.
- PDF file contents, About marketing-site content, and social destinations.
- A tax formula. Totals come from recorded baselines only.

A Core pass requires the accepted shopper result on the account named in the case. Reproducing a known demo quirk is not a Core pass.

## 2. Environment, assumptions, and blockers

| Item | Value |
| --- | --- |
| Site | `https://www.saucedemo.com/` |
| Browser | Chromium |
| Viewport | 1440 × 900 |
| Default Core account | `standard_user` |
| Password | `secret_sauce` |
| Checkout first name | `Jane` |
| Checkout last name | `Doe` |
| Checkout postal code | `11000` |

Environment assumptions:

- The site responds and the login page loads.
- Chromium can open the site without a Cloudflare challenge, captcha, or cookie banner. That was observed again on 29 December 2026.

If the site is unavailable, or an unexpected challenge or banner blocks the login page, the case is **blocked**. A blocked run is not a Core pass and is not a failed shopper assertion.

### 2.1 Standard catalog observed on 29 December 2026

Default sort is **Name (A to Z)**.

| Product | Price | Details URL observed |
| --- | --- | --- |
| Sauce Labs Backpack | `$29.99` | `inventory-item.html?id=4` |
| Sauce Labs Bike Light | `$9.99` | `inventory-item.html?id=0` |
| Sauce Labs Bolt T-Shirt | `$15.99` | `inventory-item.html?id=1` |
| Sauce Labs Fleece Jacket | `$49.99` | `inventory-item.html?id=5` |
| Sauce Labs Onesie | `$7.99` | `inventory-item.html?id=2` |
| Test.allTheThings() T-Shirt (Red) | `$15.99` | `inventory-item.html?id=3` |

Each inventory card showed the product name, the description recorded in section 2.2, the price, and **Add to cart**.

### 2.2 Product descriptions observed on 29 December 2026

| Product | Description |
| --- | --- |
| Sauce Labs Backpack | `carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.` |
| Sauce Labs Bike Light | `A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.` |
| Sauce Labs Bolt T-Shirt | `Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.` |
| Sauce Labs Fleece Jacket | `It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.` |
| Sauce Labs Onesie | `Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.` |
| Test.allTheThings() T-Shirt (Red) | `This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.` |

### 2.3 Recorded baseline totals

The expected money values are recorded baselines. They are fixed before execution. A totals check compares the page with the baseline for that fixture. Reading a displayed total and comparing it with itself is not a check.

| Fixture | Item total | Tax | Total | Source |
| --- | --- | --- | --- | --- |
| Sauce Labs Backpack | `$29.99` | `$2.40` | `$32.39` | Approved Smoke baseline |
| Sauce Labs Onesie | `$7.99` | `$0.64` | `$8.63` | Observed 29 December 2026 |
| Sauce Labs Bike Light | `$9.99` | `$0.80` | `$10.79` | Observed 29 December 2026 |
| Backpack + Onesie | `$37.98` | `$3.04` | `$41.02` | Observed 29 December 2026 |
| Backpack + Bike Light + Onesie | `$47.97` | `$3.84` | `$51.81` | Observed 29 December 2026 |

The site did not publish a tax rule. Do not compute tax from an assumed percentage. A new product combination needs its own recorded expected tax before a case treats that tax as known.

### 2.4 Clean starting state

Each Core case starts in a fresh Chromium context at 1440 × 900, unless the case itself is a logged-out visit. Close the browser context after every run, including failed and blocked runs.

**Reset App State** is an explicit setup only when a case names it. Logout does not clear the cart.

## 3. How to read a case

Each case has ID, linked test area, suite, account and data, preconditions, action, expected result, and cleanup.

Independent Core cases do not depend on leftover cart state from another case.

## 4. Core cases

### SD-CORE-001 — Empty login shows username required

| Field | Value |
| --- | --- |
| ID | `SD-CORE-001` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | No username. No password. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Submit the login form with both fields empty. |
| Expected result | Login is refused. The page shows `Epic sadface: Username is required`. The inventory does not open. |
| Cleanup | Close the browser context. |

### SD-CORE-002 — Password only shows username required

| Field | Value |
| --- | --- |
| ID | `SD-CORE-002` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | Password `secret_sauce`. Username empty. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Enter the password only. Submit the login form. |
| Expected result | Login is refused. The page shows `Epic sadface: Username is required`. |
| Cleanup | Close the browser context. |

### SD-CORE-003 — Username only shows password required

| Field | Value |
| --- | --- |
| ID | `SD-CORE-003` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | Username `standard_user`. Password empty. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Enter the username only. Submit the login form. |
| Expected result | Login is refused. The page shows `Epic sadface: Password is required`. |
| Cleanup | Close the browser context. |

### SD-CORE-004 — Wrong password is refused

| Field | Value |
| --- | --- |
| ID | `SD-CORE-004` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | Username `standard_user`. Password `wrong_password`. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Enter the username and the wrong password. Submit the login form. |
| Expected result | Login is refused. The page shows `Epic sadface: Username and password do not match any user in this service`. |
| Cleanup | Close the browser context. |

### SD-CORE-005 — Unknown username is refused

| Field | Value |
| --- | --- |
| ID | `SD-CORE-005` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | Username `not_a_user`. Password `secret_sauce`. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Enter the unknown username and the published password. Submit the login form. |
| Expected result | Login is refused. The page shows `Epic sadface: Username and password do not match any user in this service`. |
| Cleanup | Close the browser context. |

### SD-CORE-006 — locked_out_user cannot log in

| Field | Value |
| --- | --- |
| ID | `SD-CORE-006` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | Username `locked_out_user`. Password `secret_sauce`. |
| Preconditions | Fresh Chromium context at 1440 × 900. Login page is open while logged out. |
| Action | Enter `locked_out_user` and `secret_sauce`. Submit the login form. |
| Expected result | Login is refused. The page shows `Epic sadface: Sorry, this user has been locked out.` The inventory does not open. |
| Cleanup | Close the browser context. |

### SD-CORE-007 — Inventory lists the six standard products

| Field | Value |
| --- | --- |
| ID | `SD-CORE-007` |
| Linked test area | `SD-INVENTORY` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Catalog in section 2.1 and descriptions in section 2.2. |
| Preconditions | Fresh Chromium context at 1440 × 900. `standard_user` is logged in. Inventory is open. Cart is empty. |
| Action | Read the Products heading, sort control, and the six product cards. |
| Expected result | The heading is **Products**. Default sort is **Name (A to Z)**. Exactly six products are listed, in this order: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red). Each card shows the recorded name, description, price, and **Add to cart**. The cart icon shows no count. |
| Cleanup | Close the browser context. |

### SD-CORE-008 — Sort Name (A to Z)

| Field | Value |
| --- | --- |
| ID | `SD-CORE-008` |
| Linked test area | `SD-SORT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Choose **Name (A to Z)**. |
| Expected result | Product order is Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red). |
| Cleanup | Close the browser context. |

### SD-CORE-009 — Sort Name (Z to A)

| Field | Value |
| --- | --- |
| ID | `SD-CORE-009` |
| Linked test area | `SD-SORT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Choose **Name (Z to A)**. |
| Expected result | Product order is Test.allTheThings() T-Shirt (Red), Sauce Labs Onesie, Sauce Labs Fleece Jacket, Sauce Labs Bolt T-Shirt, Sauce Labs Bike Light, Sauce Labs Backpack. |
| Cleanup | Close the browser context. |

### SD-CORE-010 — Sort Price (low to high)

| Field | Value |
| --- | --- |
| ID | `SD-CORE-010` |
| Linked test area | `SD-SORT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Choose **Price (low to high)**. |
| Expected result | Product order observed on 29 December 2026 is Sauce Labs Onesie `$7.99`, Sauce Labs Bike Light `$9.99`, Sauce Labs Bolt T-Shirt `$15.99`, Test.allTheThings() T-Shirt (Red) `$15.99`, Sauce Labs Backpack `$29.99`, Sauce Labs Fleece Jacket `$49.99`. |
| Cleanup | Close the browser context. |

The two `$15.99` products kept Bolt T-Shirt before the red T-shirt on this observation. Record a new observation before changing that relative order.

### SD-CORE-011 — Sort Price (high to low)

| Field | Value |
| --- | --- |
| ID | `SD-CORE-011` |
| Linked test area | `SD-SORT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Choose **Price (high to low)**. |
| Expected result | Product order observed on 29 December 2026 is Sauce Labs Fleece Jacket `$49.99`, Sauce Labs Backpack `$29.99`, Sauce Labs Bolt T-Shirt `$15.99`, Test.allTheThings() T-Shirt (Red) `$15.99`, Sauce Labs Bike Light `$9.99`, Sauce Labs Onesie `$7.99`. |
| Cleanup | Close the browser context. |

### SD-CORE-012 — Product name opens the matching details page

| Field | Value |
| --- | --- |
| ID | `SD-CORE-012` |
| Linked test area | `SD-PDP` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. All six standard products. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | For each product, open the inventory, click the product name, and read the details page. |
| Expected result | Each name opens `inventory-item.html` with the matching id from section 2.1. The details page shows that product’s name, the description from section 2.2, the recorded price, **Add to cart**, and **Back to products**. |
| Cleanup | Close the browser context. |

### SD-CORE-013 — Product image opens the matching details page

| Field | Value |
| --- | --- |
| ID | `SD-CORE-013` |
| Linked test area | `SD-PDP` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. All six standard products. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | For each product, open the inventory, click the product image, and read the details page. |
| Expected result | Each image opens the same details URL and product name as the matching name click in `SD-CORE-012`. The price matches section 2.1. |
| Cleanup | Close the browser context. |

### SD-CORE-014 — Details page add and remove update the cart

| Field | Value |
| --- | --- |
| ID | `SD-CORE-014` |
| Linked test area | `SD-PDP` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Product: Sauce Labs Backpack. |
| Preconditions | Fresh context. `standard_user` is logged in. Backpack details page is open. Cart is empty. |
| Action | Click **Add to cart**. Then click **Remove**. |
| Expected result | After add, the button is **Remove** and the cart icon shows count `1`. After remove, the button is **Add to cart** and the cart icon shows no count. |
| Cleanup | Close the browser context. |

### SD-CORE-015 — Back to products returns to the inventory

| Field | Value |
| --- | --- |
| ID | `SD-CORE-015` |
| Linked test area | `SD-PDP` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Product: Sauce Labs Backpack. |
| Preconditions | Fresh context. Backpack details page is open. |
| Action | Click **Back to products**. |
| Expected result | The browser returns to `inventory.html`. The **Products** heading is visible. |
| Cleanup | Close the browser context. |

### SD-CORE-016 — Cart shows two added products

| Field | Value |
| --- | --- |
| ID | `SD-CORE-016` |
| Linked test area | `SD-CART` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Products: Sauce Labs Backpack `$29.99` and Sauce Labs Onesie `$7.99`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. Cart is empty. |
| Action | Add Backpack. Add Onesie. Open the cart. |
| Expected result | The cart icon shows count `2`. The page title is **Your Cart**. The cart lists exactly those two lines. Each line shows quantity `1`, the recorded description, the recorded price, and **Remove**. **Continue Shopping** and **Checkout** are available. |
| Cleanup | Close the browser context. |

### SD-CORE-017 — Remove one cart line keeps the other

| Field | Value |
| --- | --- |
| ID | `SD-CORE-017` |
| Linked test area | `SD-CART` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Start with Backpack, Bike Light, and Onesie in the cart. |
| Preconditions | Fresh context. The three products are in the cart. Cart count is `3`. |
| Action | Open the cart. Remove Sauce Labs Bike Light. |
| Expected result | Bike Light is gone. Backpack and Onesie remain. Cart count is `2`. |
| Cleanup | Close the browser context. |

### SD-CORE-018 — Continue Shopping returns to the inventory and keeps the cart

| Field | Value |
| --- | --- |
| ID | `SD-CORE-018` |
| Linked test area | `SD-CART` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart contains Backpack and Onesie. |
| Preconditions | Fresh context. **Your Cart** lists Backpack and Onesie. |
| Action | Click **Continue Shopping**. |
| Expected result | The inventory opens. Cart count remains `2`. Backpack and Onesie show **Remove**. Bike Light still shows **Add to cart**. |
| Cleanup | Close the browser context. |

### SD-CORE-019 — Empty cart still offers Continue Shopping and Checkout

| Field | Value |
| --- | --- |
| ID | `SD-CORE-019` |
| Linked test area | `SD-CART` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Empty cart. |
| Preconditions | Fresh context. `standard_user` is logged in. Cart is empty. |
| Action | Open the cart. |
| Expected result | The page title is **Your Cart**. No product line is listed. **Continue Shopping** and **Checkout** are still available. |
| Cleanup | Close the browser context. |

This case does not continue into empty-cart checkout. Empty-cart checkout is a demo quirk, not a Core purchase path.

### SD-CORE-020 — Checkout requires First Name

| Field | Value |
| --- | --- |
| ID | `SD-CORE-020` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart contains at least Sauce Labs Backpack. |
| Preconditions | Fresh context. Checkout: Your Information is open. |
| Action | Leave First Name, Last Name, and Postal Code empty. Click **Continue**. |
| Expected result | Checkout stays on the information page. The page shows `Error: First Name is required`. |
| Cleanup | Close the browser context. |

### SD-CORE-021 — Checkout requires Last Name

| Field | Value |
| --- | --- |
| ID | `SD-CORE-021` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. First name `Jane`. Last name and postal code empty. |
| Preconditions | Fresh context. Checkout: Your Information is open with at least one cart line. |
| Action | Enter first name `Jane` only. Click **Continue**. |
| Expected result | Checkout stays on the information page. The page shows `Error: Last Name is required`. |
| Cleanup | Close the browser context. |

### SD-CORE-022 — Checkout requires Postal Code

| Field | Value |
| --- | --- |
| ID | `SD-CORE-022` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. First name `Jane`. Last name `Doe`. Postal code empty. |
| Preconditions | Fresh context. Checkout: Your Information is open with at least one cart line. |
| Action | Enter `Jane` and `Doe`. Leave postal code empty. Click **Continue**. |
| Expected result | Checkout stays on the information page. The page shows `Error: Postal Code is required`. |
| Cleanup | Close the browser context. |

### SD-CORE-023 — Cancel on checkout information returns to the cart

| Field | Value |
| --- | --- |
| ID | `SD-CORE-023` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart contains Backpack, Bike Light, and Onesie. |
| Preconditions | Fresh context. Checkout: Your Information is open. |
| Action | Click **Cancel**. |
| Expected result | The browser returns to **Your Cart**. The same three product lines are still present. |
| Cleanup | Close the browser context. |

### SD-CORE-024 — Cancel on overview returns to the inventory and keeps the cart

| Field | Value |
| --- | --- |
| ID | `SD-CORE-024` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart contains Backpack, Bike Light, and Onesie. Checkout values `Jane` / `Doe` / `11000`. |
| Preconditions | Fresh context. Checkout: Overview is open for those three lines. |
| Action | Click **Cancel**. |
| Expected result | The inventory opens. Cart count remains `3`. Backpack, Bike Light, and Onesie show **Remove**. |
| Cleanup | Close the browser context. |

### SD-CORE-025 — Overview totals for Backpack plus Onesie match the recorded baseline

| Field | Value |
| --- | --- |
| ID | `SD-CORE-025` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart: Sauce Labs Backpack and Sauce Labs Onesie. Checkout values `Jane` / `Doe` / `11000`. Recorded baseline: item total `$37.98`, tax `$3.04`, total `$41.02`. |
| Preconditions | Fresh context. Those two products are in the cart. |
| Action | Check out with the filled checkout values. Read overview lines and totals. Compare the money values with the recorded baseline in section 2.3. |
| Expected result | Overview lists exactly Backpack and Onesie. Payment is `SauceCard #31337`. Shipping is `Free Pony Express Delivery!`. Item total is `$37.98`. Tax is `$3.04`. Total is `$41.02`. |
| Cleanup | Close the browser context. |

### SD-CORE-026 — Overview totals for Onesie match the recorded baseline

| Field | Value |
| --- | --- |
| ID | `SD-CORE-026` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart: Sauce Labs Onesie only. Recorded baseline: item total `$7.99`, tax `$0.64`, total `$8.63`. |
| Preconditions | Fresh context. Onesie is the only cart line. |
| Action | Check out with `Jane` / `Doe` / `11000`. Compare overview totals with the Onesie baseline. |
| Expected result | Overview lists exactly Sauce Labs Onesie at `$7.99`. Item total is `$7.99`. Tax is `$0.64`. Total is `$8.63`. |
| Cleanup | Close the browser context. |

### SD-CORE-027 — Overview totals for Bike Light match the recorded baseline

| Field | Value |
| --- | --- |
| ID | `SD-CORE-027` |
| Linked test area | `SD-CHECKOUT` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart: Sauce Labs Bike Light only. Recorded baseline: item total `$9.99`, tax `$0.80`, total `$10.79`. |
| Preconditions | Fresh context. Bike Light is the only cart line. |
| Action | Check out with `Jane` / `Doe` / `11000`. Compare overview totals with the Bike Light baseline. |
| Expected result | Overview lists exactly Sauce Labs Bike Light at `$9.99`. Item total is `$9.99`. Tax is `$0.80`. Total is `$10.79`. |
| Cleanup | Close the browser context. |

### SD-CORE-028 — Open Menu shows the standard items

| Field | Value |
| --- | --- |
| ID | `SD-CORE-028` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Click **Open Menu**. |
| Expected result | The menu shows **All Items**, **Dynamic Catalog**, **About**, **Logout**, and **Reset App State**. |
| Cleanup | Close the browser context. |

### SD-CORE-029 — All Items returns to the inventory

| Field | Value |
| --- | --- |
| ID | `SD-CORE-029` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. Cart is open. |
| Action | Open the menu. Click **All Items**. |
| Expected result | The inventory opens at `inventory.html`. The **Products** heading is visible. |
| Cleanup | Close the browser context. |

### SD-CORE-030 — Close Menu dismisses the menu

| Field | Value |
| --- | --- |
| ID | `SD-CORE-030` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. The menu is open on the inventory. |
| Action | Click **Close Menu**. |
| Expected result | The menu is dismissed. The inventory remains usable. |
| Cleanup | Close the browser context. |

### SD-CORE-031 — About points at the Sauce Labs site

| Field | Value |
| --- | --- |
| ID | `SD-CORE-031` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. The menu is open. |
| Action | Read the **About** link target. Do not open or assert the marketing site. |
| Expected result | **About** targets `https://saucelabs.com/`. |
| Cleanup | Close the browser context. |

### SD-CORE-032 — Reset App State clears the cart

| Field | Value |
| --- | --- |
| ID | `SD-CORE-032` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Cart contains Backpack and Onesie. |
| Preconditions | Fresh context. Cart count is `2`. |
| Action | Open the menu. Click **Reset App State**. Close the menu. Open the cart. Then return to the inventory and reload it. |
| Expected result | After reset, the cart icon shows no count. **Your Cart** lists no product lines. After the inventory reload, Backpack and Onesie show **Add to cart**. |
| Cleanup | Close the browser context. |

On 29 December 2026, immediately after reset and before reload, the inventory buttons for the removed products still showed **Remove**. That stale button state is recorded in section 6. The accepted result is the emptied cart, then **Add to cart** after reload.

### SD-CORE-033 — Logout returns to the login page

| Field | Value |
| --- | --- |
| ID | `SD-CORE-033` |
| Linked test area | `SD-MENU` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. |
| Action | Open the menu. Click **Logout**. |
| Expected result | The login page opens. The Login control is visible. |
| Cleanup | Close the browser context. |

### SD-CORE-034 — Same-context login after logout keeps the cart line

| Field | Value |
| --- | --- |
| ID | `SD-CORE-034` |
| Linked test area | `SD-SESSION` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. Sauce Labs Backpack added before logout. |
| Preconditions | Fresh context. Backpack is in the cart. |
| Action | Log out. Log in again as `standard_user` in the same context. Open the cart. |
| Expected result | **Your Cart** still lists Sauce Labs Backpack, quantity `1`, price `$29.99`. |
| Cleanup | Close the browser context. |

On 29 December 2026 the cart badge was missing on the first inventory paint after that re-login, while Backpack still showed **Remove**. After the cart was opened, the badge showed `1`. That first-paint badge gap is recorded in section 6. The accepted result is the cart line that is still present.

### SD-CORE-035 — Logged-out inventory, cart, and checkout URLs are refused

| Field | Value |
| --- | --- |
| ID | `SD-CORE-035` |
| Linked test area | `SD-SESSION` |
| Suite | Core |
| Account and data | Logged out. No account. |
| Preconditions | Fresh Chromium context at 1440 × 900. The shopper is logged out. |
| Action | Open `/inventory.html`, `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, and `/checkout-complete.html`. |
| Expected result | Each visit stays on that path’s login refusal and shows the matching message: `Epic sadface: You can only access '/inventory.html' when you are logged in.`, and the same pattern for `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, and `/checkout-complete.html`. |
| Cleanup | Close the browser context. |

### SD-CORE-036 — Successful standard_user login remains the Smoke entry, not a second Core purchase path

| Field | Value |
| --- | --- |
| ID | `SD-CORE-036` |
| Linked test area | `SD-LOGIN` |
| Suite | Core |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. Login page is open while logged out. |
| Action | Log in as `standard_user`. |
| Expected result | The inventory opens at `inventory.html`. The **Products** heading is visible. Sauce Labs Backpack shows **Add to cart**. Cart count is empty. |
| Cleanup | Close the browser context. |

This case checks the Core login success path and the empty-cart start. It does not add a product or complete checkout. The purchase path stays in the approved Smoke journey.

## 5. Result classification

Classify each case as pass, failed assertion, blocked, or not run, using the same meanings as the approved Smoke cases.

An incomplete case is not a Core pass. A blocked case is not a pass.

## 6. Observed demo quirks kept out of expected results

| Observation on 29 December 2026 | Why it is not a Core expected result |
| --- | --- |
| Empty-cart checkout still opened the information page. After valid information, overview showed item total `$0`, tax `$0.00`, and total `$0.00`. | Accepted checkout needs at least one product. |
| After **Reset App State**, inventory buttons for the cleared products still showed **Remove** until the inventory was reloaded. | The accepted reset result is the emptied cart, then **Add to cart** after reload. |
| After logout and same-context re-login, the cart badge was missing on the first inventory paint, while the cart still held Backpack. | `SD-CORE-034` asserts the cart line, not the first-paint badge. |
| On the recorded fixtures, displayed tax matched 8 percent of the item subtotal rounded to the nearest cent. | Observation only. Core uses the recorded baselines in section 2.3. |

## 7. Trace to the plan

| Case IDs | Plan area |
| --- | --- |
| `SD-CORE-001` to `SD-CORE-006`, `SD-CORE-036` | `SD-LOGIN` |
| `SD-CORE-007` | `SD-INVENTORY` |
| `SD-CORE-008` to `SD-CORE-011` | `SD-SORT` |
| `SD-CORE-012` to `SD-CORE-015` | `SD-PDP` |
| `SD-CORE-016` to `SD-CORE-019` | `SD-CART` |
| `SD-CORE-020` to `SD-CORE-027` | `SD-CHECKOUT` |
| `SD-CORE-028` to `SD-CORE-033` | `SD-MENU` |
| `SD-CORE-034`, `SD-CORE-035` | `SD-SESSION` |
