---
name: create-playwright-page-object
description: Create or edit SauceDemo Playwright page objects and fixture data. Use when a Playwright test needs a page class, locator, shopper action, or recorded SauceDemo data.
---

# Create a Playwright page object

Add SauceDemo page objects and data modules that Playwright specs can use. Follow `docs/playwright-test-authoring.md`.

## When to use

- A spec needs a page that has no page object yet.
- A locator or shopper action is missing or duplicated in a spec.
- Recorded accounts, products, checkout values, or baseline totals need a home in `playwright/src/data/saucedemo.ts`.

## Page object rules

1. Create one file per page under `playwright/src/pages/`, named `<page>.page.ts`.
2. Export one class named `<Page>Page`, constructed with `Page` from `@playwright/test`.
3. Store locators on the class. Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, and `getByText`. Use `[data-test="..."]` when a role or label is missing or ambiguous.
4. Add methods for shopper actions only: fill, click, open, submit.
5. Expose locators the spec must assert. Keep the expected result in the spec, next to the case ID.
6. Do not put case IDs, recorded totals, or tax math in the page object.
7. Do not launch a browser or create a context in a page object. The spec or fixture owns the context and closes it after every run.
8. Use a shared `HeaderPage` for the cart icon, menu, logout, and **Reset App State** when more than one page needs them.

## Suggested SauceDemo pages

Create a page object when the first test needs it:

| File | Class | Page |
| --- | --- | --- |
| `login.page.ts` | `LoginPage` | Login |
| `inventory.page.ts` | `InventoryPage` | Products |
| `product-details.page.ts` | `ProductDetailsPage` | Product details |
| `cart.page.ts` | `CartPage` | Your Cart |
| `checkout-information.page.ts` | `CheckoutInformationPage` | Checkout: Your Information |
| `checkout-overview.page.ts` | `CheckoutOverviewPage` | Checkout: Overview |
| `checkout-complete.page.ts` | `CheckoutCompletePage` | Checkout: Complete! |
| `header.page.ts` | `HeaderPage` | Shared header and menu |

## Data module

Put stable SauceDemo fixtures in `playwright/src/data/saucedemo.ts`:

- Site URL `https://www.saucedemo.com/`
- `standard_user` / `secret_sauce`
- Smoke product Sauce Labs Backpack at `$29.99`
- Checkout values `Jane`, `Doe`, `11000`
- Recorded Smoke baseline: item total `$29.99`, tax `$2.40`, total `$32.39`
- Smoke copy: `SauceCard #31337`, `Free Pony Express Delivery!`, and the approved dispatch message

Do not compute tax in this module. Record only approved expected money values.

## After writing

- Update the spec to use the new page object.
- Keep assertions in the spec.
- Do not change the Cursor IDE run setup.
- Prefer running the affected spec from the Cursor IDE Testing sidebar.
