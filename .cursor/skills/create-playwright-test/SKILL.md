---
name: create-playwright-test
description: Create or edit SauceDemo Playwright Test specs from approved case IDs. Use when asked to add, automate, or change a Playwright test, Smoke journey, or SauceDemo spec in this repository.
---

# Create a Playwright test

Write SauceDemo tests in the Playwright TypeScript project. Follow `docs/playwright-test-authoring.md` and the Cursor rules for Playwright authoring.

## When to use

- The user asks to create, automate, or edit a Playwright test in this repo.
- The user names a case ID such as `SD-SMOKE-001`.
- The user asks to automate the SauceDemo Smoke journey.

Do not use this skill to build the Selenium project.

## Before writing code

1. Read `docs/playwright-test-authoring.md`.
2. Read the approved case for every ID you will automate. If the case is not approved, stop and say so.
3. Read `playwright/playwright.config.ts`, `playwright/src/env.ts`, and any existing page objects the case needs.
4. Confirm the task actually asks to automate the case. Authoring docs and skills alone are not a request to add the Smoke spec.

## Choose the test shape

| Request | Shape |
| --- | --- |
| SauceDemo Smoke | One test, seven `test.step` blocks, IDs `SD-SMOKE-001` through `SD-SMOKE-007`, fail-fast |
| Independent approved Core or Extended case | One test per case ID, fresh context, no leftover cart from another test |
| Local scaffold | Leave `playwright/tests/smoke.spec.ts` unless the task asks to change it |

Smoke is one journey. Do not create seven independent Smoke tests.

## Write the spec

1. Put SauceDemo specs under `playwright/tests/saucedemo/`. Smoke goes in `playwright/tests/saucedemo/smoke.spec.ts`.
2. Import `test` and `expect` from `@playwright/test`.
3. Use the `page` fixture so Playwright Test opens a fresh context and closes it after the run.
4. Keep Chromium and viewport 1440 × 900.
5. Put the case ID in the title or step title, add a `{ type: "case" }` annotation, and tag the suite (`@smoke`, `@core`, or `@extended`).
6. Drive the UI through page objects. Create a missing page object with the `create-playwright-page-object` skill.
7. Put accounts, checkout values, product names, and recorded totals in `playwright/src/data/saucedemo.ts`.
8. Assert the approved expected result with web-first assertions.
9. For totals, compare the page with the recorded baseline. For Smoke Backpack that is `$29.99`, `$2.40`, `$32.39`. Do not read a displayed total and expect that same value.
10. If a required page object or data constant is missing, add it. Do not inline a second copy of the same locator or money value in the spec.

## Smoke journey checklist

When automating Smoke, implement this order in one test:

1. Fresh context at 1440 × 900.
2. `SD-SMOKE-001` login as `standard_user`.
3. `SD-SMOKE-002` add Sauce Labs Backpack.
4. `SD-SMOKE-003` cart shows exactly one Backpack.
5. `SD-SMOKE-004` checkout information `Jane` / `Doe` / `11000`.
6. `SD-SMOKE-005` overview and recorded baseline totals.
7. `SD-SMOKE-006` confirmation copy.
8. `SD-SMOKE-007` empty cart after **Back Home**.
9. Context closed after the run.

If a step fails or is blocked, later steps stay unrun. Do not continue the purchase path.

## Blocked site

If SauceDemo is down, or a Cloudflare challenge, captcha, or unexpected banner blocks login, stop and report the run as blocked. Do not add bypass or stealth tooling.

## After writing

1. Do not change the Cursor IDE run setup.
2. Prefer telling the user to run the spec from the Cursor IDE Testing sidebar, `chromium` project.
3. From `playwright/`, `npm test`, `npm run lint`, and `npm run typecheck` are the terminal fallback.
4. Do not commit `.env`, reports, or traces.
