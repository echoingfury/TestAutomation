# SauceDemo Extended functional test cases

**Project:** Playwright / TypeScript  
**Target:** SauceDemo (Swag Labs)  
**Source plan:** `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/docs/saucedemo-functional-test-plan.md`  
**Approved Smoke cases:** `/cursor/stores/bc-5205e1c9-ea6d-432a-a46a-2d10a9346961/docs/saucedemo-smoke-test-cases.md`  
**Core cases:** `docs/saucedemo-core-test-cases.md`  
**Document status:** Approved  
**Suite covered:** Extended only  
**Execution model:** Independent cases. Each case uses a fresh browser context.  
**Case count:** 12  
**Observation date:** 29 December 2026  
**Approval date:** 29 December 2026  
**Next step:** automation when asked.

This document specifies the Extended functional cases for the public SauceDemo store. Extended covers Dynamic Catalog, published problem-account characterization, and footer checks. These cases stay separate from Smoke and Core.

Happy-path purchase cases continue to use `standard_user`. Problem accounts are expected to differ from that standard path.

Automation code, page objects, and execution scripts are out of this document.

## 1. Scope

In scope:

- Dynamic Catalog: Lazy Load, Spinner, and Slider.
- Characterization of `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user`.
- Footer copy, social link targets, and the non-link Terms and Privacy text.

Out of this document:

- Smoke and Core cases.
- `locked_out_user`, which is covered by `SD-CORE-006`.
- About marketing-site content and social destinations after the link is followed.
- Treating a problem-account quirk as a standard shopper defect.
- Pinning `visual_user` prices. Those prices changed between observations on 29 December 2026.

## 2. Environment, assumptions, and blockers

| Item | Value |
| --- | --- |
| Site | `https://www.saucedemo.com/` |
| Browser | Chromium |
| Viewport | 1440 × 900 |
| Password for every listed user | `secret_sauce` |

If the site is unavailable, or an unexpected challenge or banner blocks the login page, the case is **blocked**.

Each Extended case starts in a fresh Chromium context at 1440 × 900. Close the browser context after every run, including failed and blocked runs.

Dynamic Catalog pages must wait for catalog content. Do not assert products from the first paint alone.

## 3. Extended cases

### SD-EXTENDED-001 — Dynamic Catalog reveals the three catalog links

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-001` |
| Linked test area | `SD-DYNAMIC` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. The menu is open. |
| Action | Click **Dynamic Catalog**. |
| Expected result | The menu shows **Lazy Load**, **Spinner**, and **Slider**. |
| Cleanup | Close the browser context. |

### SD-EXTENDED-002 — Lazy Load shows the longer catalog

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-002` |
| Linked test area | `SD-DYNAMIC` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. Dynamic Catalog links are visible. |
| Action | Open **Lazy Load**. Wait for catalog content. |
| Expected result | The browser opens `/dynamic-catalog-lazy-load.html`. The heading is **Dynamic Catalog - Lazy Load**. The catalog is longer than the six standard products and includes size variants. On 29 December 2026 the visible names included Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt (XS), Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red) (XS), Sauce Labs Backpack, Sauce Labs Fleece Jacket (XS) through (XXL), and Test.allTheThings() T-Shirt (Red) (S). |
| Cleanup | Close the browser context. |

Lazy-load content can grow after the first paint. Wait for catalog content before asserting the longer list.

### SD-EXTENDED-003 — Spinner shows the six standard products after the wait

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-003` |
| Linked test area | `SD-DYNAMIC` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. Dynamic Catalog links are visible. |
| Action | Open **Spinner**. Read the page immediately, then wait for catalog content. |
| Expected result | The browser opens `/dynamic-catalog-spinner.html`. The heading is **Dynamic Catalog - Spinner**. Immediately after load on 29 December 2026, the six products were not yet listed. After the wait, the six standard products were listed: Sauce Labs Bike Light `$9.99`, Sauce Labs Bolt T-Shirt `$15.99`, Sauce Labs Onesie `$7.99`, Test.allTheThings() T-Shirt (Red) `$15.99`, Sauce Labs Backpack `$29.99`, Sauce Labs Fleece Jacket `$49.99`. |
| Cleanup | Close the browser context. |

The accepted result is the heading plus the six standard products after the wait. An assertion on the first paint alone does not satisfy this case.

### SD-EXTENDED-004 — Slider shows Bike Light first, then later content

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-004` |
| Linked test area | `SD-DYNAMIC` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in. Dynamic Catalog links are visible. |
| Action | Open **Slider**. Read the first visible product. Wait, then read the visible product again. |
| Expected result | The browser opens `/dynamic-catalog-slider.html`. The heading is **Dynamic Catalog - Slider**. Immediately after load on 29 December 2026, only Sauce Labs Bike Light at `$9.99` was visible. After a later wait, the visible product had changed to Sauce Labs Onesie at `$7.99`. |
| Cleanup | Close the browser context. |

Do not treat one slider product as a permanent catalog. The case waits for content and records that the visible product can change.

### SD-EXTENDED-005 — problem_user inventory images use the broken asset

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-005` |
| Linked test area | `SD-ACCOUNTS` |
| Suite | Extended |
| Account and data | `problem_user` / `secret_sauce`. |
| Preconditions | Fresh context. Login page is open while logged out. |
| Action | Log in as `problem_user`. Read the six inventory images. |
| Expected result | Login succeeds and the inventory opens. All six product images use the broken `sl-404` asset. On 29 December 2026 that asset was `/assets/sl-404-Cq1a9k9X.jpg`. Product names and the standard prices from the Core catalog are still shown. |
| Cleanup | Close the browser context. |

### SD-EXTENDED-006 — problem_user Backpack name opens Fleece Jacket details

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-006` |
| Linked test area | `SD-ACCOUNTS` |
| Suite | Extended |
| Account and data | `problem_user` / `secret_sauce`. |
| Preconditions | Fresh context. `problem_user` is logged in on the inventory. |
| Action | Click the Sauce Labs Backpack name. |
| Expected result | The details page is `inventory-item.html?id=5`. The details title is **Sauce Labs Fleece Jacket**, not Sauce Labs Backpack. |
| Cleanup | Close the browser context. |

This is published `problem_user` behaviour. It is not a `standard_user` Core failure.

### SD-EXTENDED-007 — performance_glitch_user reaches the standard inventory

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-007` |
| Linked test area | `SD-ACCOUNTS` |
| Suite | Extended |
| Account and data | `performance_glitch_user` / `secret_sauce`. |
| Preconditions | Fresh context. Login page is open while logged out. |
| Action | Log in as `performance_glitch_user`. Wait for the inventory. |
| Expected result | Login reaches `inventory.html`. The **Products** heading and the six standard products are shown, with the standard names, descriptions, prices, and working product images. |
| Cleanup | Close the browser context. |

The plan recorded a login delay of about 5 seconds on 20 December 2026. On 29 December 2026 the same login reached the inventory in under one second. This case requires a successful inventory load. It does not require a 5-second delay. Allow a longer wait than `standard_user` if the delay returns.

### SD-EXTENDED-008 — error_user Finish stays on Checkout: Overview

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-008` |
| Linked test area | `SD-ACCOUNTS` |
| Suite | Extended |
| Account and data | `error_user` / `secret_sauce`. Sauce Labs Backpack. Checkout values `Jane` / `Doe` / `11000`. |
| Preconditions | Fresh context. `error_user` is logged in. |
| Action | Add Backpack. Check out with the filled checkout values. Click **Finish** on Checkout: Overview. |
| Expected result | Login and checkout information succeed. Overview opens and shows Backpack. After **Finish**, the browser stays on Checkout: Overview. The thank-you page does not open. **Finish** is still present. |
| Cleanup | Close the browser context. |

### SD-EXTENDED-009 — visual_user first image is broken and prices are not the standard catalog

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-009` |
| Linked test area | `SD-ACCOUNTS` |
| Suite | Extended |
| Account and data | `visual_user` / `secret_sauce`. |
| Preconditions | Fresh context. Login page is open while logged out. |
| Action | Log in as `visual_user`. Read inventory images and prices. |
| Expected result | Login succeeds and the inventory opens. The first product image, Sauce Labs Backpack, uses the broken `sl-404` asset. The other five product images are the normal product assets. The displayed prices are not the standard catalog prices in the Core cases. |
| Cleanup | Close the browser context. |

On 29 December 2026 two `visual_user` logins showed different price sets, including Backpack values `$48.55` and `$65.86`. Do not pin exact `visual_user` prices. The accepted characterization is the broken first image, the normal remaining images, and prices that are not the standard catalog.

### SD-EXTENDED-010 — Footer copy is present

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-010` |
| Linked test area | `SD-FOOTER` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Read the footer. |
| Expected result | The footer shows `© 2026 Sauce Labs. All Rights Reserved. Terms of Service \| Privacy Policy`. |
| Cleanup | Close the browser context. |

### SD-EXTENDED-011 — Social links point at the Sauce Labs profiles

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-011` |
| Linked test area | `SD-FOOTER` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Read the X, Facebook, and LinkedIn footer links. Do not open the destinations. |
| Expected result | X targets `https://x.com/saucelabs`. Facebook targets `https://www.facebook.com/saucelabs`. LinkedIn targets `https://www.linkedin.com/company/sauce-labs/`. Each link opens in a new tab. |
| Cleanup | Close the browser context. |

### SD-EXTENDED-012 — Terms of Service and Privacy Policy are not links

| Field | Value |
| --- | --- |
| ID | `SD-EXTENDED-012` |
| Linked test area | `SD-FOOTER` |
| Suite | Extended |
| Account and data | `standard_user` / `secret_sauce`. |
| Preconditions | Fresh context. `standard_user` is logged in on the inventory. |
| Action | Inspect **Terms of Service** and **Privacy Policy** in the footer. |
| Expected result | Both labels are present as text. Neither label is a link. The only footer links are X, Facebook, and LinkedIn. |
| Cleanup | Close the browser context. |

## 4. Result classification

Classify each case as pass, failed assertion, blocked, or not run, using the same meanings as the approved Smoke cases.

A problem-account case passes when the published demo behaviour is present. A `standard_user` happy path is not the expected result for those accounts.

## 5. Trace to the plan

| Case IDs | Plan area |
| --- | --- |
| `SD-EXTENDED-001` to `SD-EXTENDED-004` | `SD-DYNAMIC` |
| `SD-EXTENDED-005` to `SD-EXTENDED-009` | `SD-ACCOUNTS` |
| `SD-EXTENDED-010` to `SD-EXTENDED-012` | `SD-FOOTER` |
