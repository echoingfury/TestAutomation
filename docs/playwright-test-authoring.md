# Playwright test authoring

**Project:** Playwright / TypeScript  
**Runner:** Playwright Test  
**Target:** SauceDemo, `https://www.saucedemo.com/`  
**Browser:** Chromium  
**Viewport:** 1440 × 900  
**Preferred run path:** Cursor IDE Testing sidebar

This document describes how SauceDemo Playwright tests in this repository are structured, named, traced to approved case IDs, and run. It is the authoring contract for people and agents who write or edit those tests.

Automation of the SauceDemo Smoke journey is a later task. This document specifies the shape that automation must take. It does not add that journey.

The Selenium project is later work: Python and pytest, targeting ParaBank. Do not add Selenium files while writing Playwright tests.

## 1. Sources of truth

Write a test only from an approved case. Do not invent IDs, expected results, or shopper rules.

| Document | Role |
| --- | --- |
| SauceDemo functional test plan | Scope, named areas (`SD-LOGIN`, `SD-CART`, …), recorded fixtures, and suite designations |
| Approved Smoke cases | The seven named Smoke steps, recorded baseline totals, copy contract, and result classification |
| Approved Core cases | `docs/saucedemo-core-test-cases.md`: independent Core cases `SD-CORE-001` through `SD-CORE-036` |
| Approved Extended cases | `docs/saucedemo-extended-test-cases.md`: independent Extended cases `SD-EXTENDED-001` through `SD-EXTENDED-012` |
| This document | How those cases become Playwright Test code |

Until a case document lives in this repository, use the approved copy supplied with the task. When it is added to the repo, keep the same IDs and expected results.

Core and Extended cases use the same authoring rules as Smoke. Automate a case only when a task asks for it.

## 2. Project layout

The Playwright project lives in `playwright/`.

```text
playwright/
  playwright.config.ts
  src/
    env.ts
    data/
      saucedemo.ts
    pages/
      login.page.ts
      inventory.page.ts
      product-details.page.ts
      cart.page.ts
      checkout-information.page.ts
      checkout-overview.page.ts
      checkout-complete.page.ts
      header.page.ts
  tests/
    smoke.spec.ts
    saucedemo/
      smoke.spec.ts
      core/
      extended/
```

| Path | Contents |
| --- | --- |
| `playwright/tests/smoke.spec.ts` | Local scaffold check. It opens an in-memory page. It has no SauceDemo case ID. |
| `playwright/tests/saucedemo/` | SauceDemo specs, grouped by suite. |
| `playwright/src/pages/` | Page objects. One class per SauceDemo page or shared header. |
| `playwright/src/data/saucedemo.ts` | Accounts, checkout fixture values, product names and prices, and approved recorded totals. |
| `playwright/src/env.ts` | `BASE_URL` from the gitignored `.env`. |

Create a page object or data module when the first test that needs it is written. Do not add empty placeholders.

Keep Selenium and pytest out of `playwright/`.

## 3. Naming

### 3.1 Case IDs

Approved case IDs use this pattern:

```text
SD-<SUITE>-<NNN>
```

Examples: `SD-SMOKE-001`, `SD-SMOKE-007`, `SD-CORE-001`, `SD-EXTENDED-001`.

Do not mint an ID that is not in an approved case document.

Each case also names a test area, such as `SD-LOGIN` or `SD-CHECKOUT`. The area is a trace field. It is not a substitute for the case ID.

### 3.2 Spec files

| Suite | File |
| --- | --- |
| Local scaffold | `playwright/tests/smoke.spec.ts` |
| SauceDemo Smoke | `playwright/tests/saucedemo/smoke.spec.ts` |
| SauceDemo Core | `playwright/tests/saucedemo/core/<area>.spec.ts` |
| SauceDemo Extended | `playwright/tests/saucedemo/extended/<area>.spec.ts` |

Use kebab-case file names. One Smoke spec holds the single journey.

### 3.3 Test titles

A SauceDemo test title starts with the case ID, then a short description of the shopper result:

```text
SD-SMOKE-001 Successful standard_user login
```

The Smoke journey is one Playwright test. Its title names the journey and keeps the step IDs in the named steps:

```text
SD-SMOKE standard_user purchase journey
```

Each `test.step` title starts with the step ID:

```text
SD-SMOKE-001 Successful standard_user login
SD-SMOKE-002 Add one product from the inventory
SD-SMOKE-003 Cart shows exactly one Backpack
SD-SMOKE-004 Valid checkout information opens the overview
SD-SMOKE-005 Overview shows one Backpack and the approved baseline totals
SD-SMOKE-006 Finish shows the order confirmation
SD-SMOKE-007 Cart is empty after the completed order
```

The local scaffold test keeps a plain title and no SauceDemo ID.

### 3.4 Page objects and data

| Kind | Convention | Example |
| --- | --- | --- |
| Page object file | `<page>.page.ts` | `inventory.page.ts` |
| Page object class | PascalCase + `Page` | `InventoryPage` |
| Data module | `src/data/saucedemo.ts` | `smokeCheckout`, `backpackBaseline` |

## 4. Traceability

Every SauceDemo test traces to an approved case. Put the ID in all of these places:

1. The test title, or the `test.step` title for a Smoke step.
2. A Playwright annotation `{ type: "case", description: "SD-SMOKE-001" }`.
3. A tag for the suite, such as `{ tag: "@smoke" }`.
4. A short comment that names the linked test area, such as `SD-LOGIN`.

Example for one independent Core case:

```ts
import { expect, test } from "@playwright/test";

test(
  "SD-CORE-001 Example approved case title",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-001" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    // Assertions follow the approved expected result.
  },
);
```

Do not replace a missing approved case with a guessed ID. If the case is not approved, do not automate it.

The HTML report and the Cursor Testing sidebar both show the title, so the ID in the title is the primary trace a reviewer sees.

## 5. Page objects

Page objects wrap SauceDemo pages. Specs describe the case. Page objects hold locators and user actions.

Rules:

- One class per page, or one class for the shared header and menu.
- Construct the object with the Playwright `Page`.
- Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, and `getByText`. Use a SauceDemo `data-test` attribute when a role or label is missing or ambiguous.
- Expose locators the test must assert, such as the Products heading or the cart count.
- Keep assertions in the spec, next to the case ID. A page object may wait for a page to be ready. It does not hide the expected shopper result.
- Do not put recorded totals, tax math, or case IDs inside a page object.
- Do not share one `Page` or browser context across tests.

A page object method names a shopper action: `login`, `addBackpackToCart`, `openCart`, `fillInformation`, `finishOrder`. The spec then asserts the approved expected result.

## 6. Playwright Test conventions

- Import `test` and `expect` from `@playwright/test`.
- Use the built-in `page` fixture for the default SauceDemo path. Playwright Test already opens a fresh context and page for each test and closes them after the test, including failed tests.
- Use web-first assertions: `await expect(locator).toBeVisible()`, `toHaveText`, `toHaveURL`, `toHaveCount`.
- Use Playwright auto-waiting. Do not add `page.waitForTimeout` for ordinary UI.
- Keep Chromium as the only project. Keep the SauceDemo viewport at 1440 × 900.
- Read the site URL from `BASE_URL` when it is set. The SauceDemo URL is `https://www.saucedemo.com/`.
- Keep credentials in the data module. They are the public SauceDemo demo accounts. Do not commit a filled `.env`.
- Leave retries as configured: off for local runs.

Independent Core or Extended cases each get their own test, their own fresh context, and their own ID. They do not depend on leftover cart state from another test.

## 7. Browser context lifecycle

The standard SauceDemo start is a fresh Chromium context at 1440 × 900, logged out, with an empty cart.

Close that context after every run, including failed and blocked runs. The Playwright Test fixtures do this when the test uses `page` or `context` from `@playwright/test`.

If a test creates a context itself, close it in `finally`:

```ts
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
try {
  const page = await context.newPage();
  // case steps
} finally {
  await context.close();
}
```

A fresh-context `standard_user` login starts with an empty cart. Logout does not clear the cart. Do not treat logout as cleanup that empties the cart.

**Reset App State** is an explicit alternative setup only. Use it only when a case or a tester deliberately chooses that setup instead of a fresh context.

Do not reuse `storageState` across SauceDemo tests unless an approved case requires a saved session.

## 8. Smoke journey

Smoke is one end-to-end journey with seven named steps. The seven IDs are checkpoints of that journey. They are not seven independent tests.

Approved execution order:

1. Open a fresh browser context at 1440 × 900.
2. `SD-SMOKE-001` login.
3. `SD-SMOKE-002` add Backpack.
4. `SD-SMOKE-003` verify the cart.
5. `SD-SMOKE-004` enter checkout data.
6. `SD-SMOKE-005` verify overview and totals.
7. `SD-SMOKE-006` finish and verify confirmation.
8. `SD-SMOKE-007` return home and verify the empty cart.
9. Close the browser context.

Implement that as one Playwright test and seven `test.step` blocks, in that order. Playwright Test stops the test when a step throws, so later steps stay unrun. That is the required fail-fast behavior.

```ts
import { expect, test } from "@playwright/test";

test(
  "SD-SMOKE standard_user purchase journey",
  {
    tag: "@smoke",
    annotation: [
      { type: "case", description: "SD-SMOKE-001" },
      { type: "case", description: "SD-SMOKE-002" },
      { type: "case", description: "SD-SMOKE-003" },
      { type: "case", description: "SD-SMOKE-004" },
      { type: "case", description: "SD-SMOKE-005" },
      { type: "case", description: "SD-SMOKE-006" },
      { type: "case", description: "SD-SMOKE-007" },
    ],
  },
  async ({ page }) => {
    await test.step("SD-SMOKE-001 Successful standard_user login", async () => {
      // Assert inventory URL, Products heading, and Backpack Add to cart.
    });

    await test.step("SD-SMOKE-002 Add one product from the inventory", async () => {
      // Assert Remove on Backpack and cart count 1.
    });

    await test.step("SD-SMOKE-003 Cart shows exactly one Backpack", async () => {
      // Assert exactly one Backpack line, quantity 1, price $29.99.
    });

    await test.step("SD-SMOKE-004 Valid checkout information opens the overview", async () => {
      // Jane / Doe / 11000. Assert Checkout: Overview.
    });

    await test.step("SD-SMOKE-005 Overview shows one Backpack and the approved baseline totals", async () => {
      // Compare item total, tax, and total with the recorded baseline.
    });

    await test.step("SD-SMOKE-006 Finish shows the order confirmation", async () => {
      // Assert confirmation copy, including the dispatch message.
    });

    await test.step("SD-SMOKE-007 Cart is empty after the completed order", async () => {
      // Assert empty cart count, Add to cart, and no cart lines.
    });
  },
);
```

Journey rules:

- If a step fails or is blocked, later steps are not run. Do not catch the failure and continue the purchase path.
- Do not split the seven IDs into seven independent tests.
- Do not use `test.describe.serial` as a substitute for the one-journey model.
- Smoke uses `standard_user` / `secret_sauce`, Sauce Labs Backpack, and checkout values `Jane`, `Doe`, `11000`.
- A URL alone does not pass `SD-SMOKE-001`. The inventory must show the Products heading and Backpack **Add to cart**.
- Cart and overview must contain exactly one Backpack line. An empty cart, or any extra product line, fails the step.
- Exact Smoke copy is part of the contract: `SauceCard #31337`, `Free Pony Express Delivery!`, and `Your order has been dispatched, and will arrive just as fast as the pony can get there!`.
- `SD-SMOKE-006` requires confirmation text and **Back Home**. It does not require the PDF file.
- Empty-cart checkout, problem accounts, and whitespace-only checkout fields are outside Smoke.

Classify a run as pass, failed assertion, blocked, or not run, using the approved Smoke cases. An incomplete run is not a Smoke pass. A blocked run is not a pass.

This authoring change does not add `playwright/tests/saucedemo/smoke.spec.ts`. Write that file only when a later task asks to automate the approved Smoke journey.

## 9. Independent recorded totals

A totals check compares the page with an approved recorded baseline. The expected money values are fixed before execution.

Approved Smoke baseline for Sauce Labs Backpack:

| Fixture | Item total | Tax | Total |
| --- | --- | --- | --- |
| Sauce Labs Backpack | `$29.99` | `$2.40` | `$32.39` |

Store those strings in `playwright/src/data/saucedemo.ts`. Assert the overview against those constants.

The site did not publish a tax rule. Do not compute tax from an assumed percentage. A new product combination needs its own recorded expected tax before a test treats that tax as known.

Reading a displayed total and comparing it with itself is not a check. Do not scrape the item total, tax, or total and then expect the same locator to equal the scraped value.

Other recorded fixtures named in the approved Core cases, such as Onesie or Backpack plus Onesie, use those case baselines. Do not invent a tax for a combination that no approved case records.

## 10. Blocked runs and site access

The plan recorded that Chromium opened SauceDemo without a Cloudflare challenge, captcha, or cookie banner. If the site is unavailable, or an unexpected challenge or banner blocks the login page, the run is **blocked**.

A blocked run is not a failed shopper assertion and is not a pass.

Do not add Cloudflare bypass, stealth plugins, spoofed fingerprints, captcha solvers, or similar tooling. Do not change the browser user agent to evade a challenge. Report the block and stop.

## 11. Running tests

Playwright Test is the runner. Running from the Cursor IDE Testing sidebar is the preferred path.

### 11.1 Cursor IDE

Follow the Cursor Testing sidebar steps in [`playwright/README.md`](../playwright/README.md):

1. Open the repository root in Cursor.
2. Use the recommended **Playwright Test for VS Code** extension (`ms-playwright.playwright`).
3. Open the Testing sidebar, select the `chromium` project, and run the spec.
4. On a failed run, use **Show Trace Viewer**.

Leave the Cursor IDE run setup unchanged when writing a test. Recommended extensions, working directory, and Testing sidebar steps stay as the project setup already defines them.

### 11.2 Terminal fallback

From `playwright/`:

```bash
npm test
npm run test:headed
npm run test:report
npm run lint
npm run typecheck
```

Use the terminal when the Testing sidebar is unavailable. Prefer the Cursor IDE for ordinary authoring and debugging.

`npm run test:batch` is a placeholder. Do not treat it as a SauceDemo suite runner.

## 12. What to write, and what to leave

Write:

- Page objects, data, and specs that implement approved cases.
- Titles, annotations, and tags that carry the case ID.
- The one fail-fast Smoke journey, when a later task asks for that automation.

Leave unchanged unless a setup task owns the change:

- Cursor IDE run setup.
- The local scaffold test in `playwright/tests/smoke.spec.ts`, unless a setup task replaces it.
- CI workflow shape, except when a setup task updates it.

Do not:

- Automate a case that is not approved.
- Add Selenium or pytest in the Playwright project.
- Add Cloudflare bypass or stealth tooling.
- Treat a displayed total as its own expected value.
- Continue a Smoke journey after a failed or blocked step.
