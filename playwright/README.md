# nopCommerce Playwright project

Playwright Test project in TypeScript for the public nopCommerce demos:

- Storefront: `https://demo.nopcommerce.com/`
- Admin: `https://admin-demo.nopcommerce.com/`

This folder is the framework scaffold. The current suite is a single smoke test that opens the storefront home. The 94 Ready nopCommerce cases are **not** automated. Batch 1 has not been approved.

Design documents:

- [`docs/functional-test-plan.md`](../docs/functional-test-plan.md)
- [`docs/nopcommerce-test-cases.md`](../docs/nopcommerce-test-cases.md)

There is no database in this project.

## Prerequisites

- Node.js 20 or later
- npm
- Git

## Local setup (VS Code and Cursor)

1. Clone the repository and open the **repository root** in VS Code or Cursor.
2. Install the **Playwright Test for VS Code** extension (`ms-playwright.playwright`). The same extension works in Cursor. This folder recommends it in [`.vscode/extensions.json`](.vscode/extensions.json).
3. In a terminal:

```bash
cd playwright
cp .env.example .env
npm install
npx playwright install chromium
```

4. Optional: copy [`.env.example`](.env.example) values if you need to override the demo URLs or the public admin login (`admin@yourstore.com` / `admin`). `.env` stays gitignored.

### Run from the editor

After the extension is installed, open the Testing view, select the `chromium` project, and run `tests/smoke.spec.ts`. Use the extension’s **Show trace viewer** action on a failed run.

### Run from the terminal

From `playwright/`:

```bash
# Full suite (currently the smoke test)
npm test

# Same smoke test, headed Chromium
npm run test:headed

# Open the last HTML report
npm run test:report

# Lint and typecheck
npm run lint
npm run typecheck
```

`npm run test:batch` is a placeholder. It exits without running cases because Batch 1 has not been approved.

## Configuration

[`playwright.config.ts`](playwright.config.ts) sets:

- Storefront `baseURL` from `STOREFRONT_BASE_URL` (default `https://demo.nopcommerce.com/`)
- Admin URL from `ADMIN_BASE_URL` (default `https://admin-demo.nopcommerce.com/`)
- Chromium for local runs
- Retries off locally (`retries: 0`; CI uses one retry)
- Trace and screenshot on failure
- HTML reporter

## CI

GitHub Actions workflow [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml) runs on pull requests and nightly. It installs Node and Playwright Chromium, then lints, typechecks, and runs the smoke suite. The HTML report and traces are uploaded as artifacts.

## Cloudflare

The storefront and admin hosts can show a Cloudflare “Verify you are human” check. If the smoke test stops on “Just a moment...” or HTTP 403, complete the check in a normal browser if it appears, then rerun. Headless automation on some networks may stay on that challenge.
