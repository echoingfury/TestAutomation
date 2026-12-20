# Playwright project

Playwright Test project in TypeScript.

The previous nopCommerce target and test-plan documents were removed. A replacement site has not been chosen. The current suite is a local smoke test that opens an in-memory page, so install, lint, typecheck, and CI can still run.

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

4. After a replacement site is chosen, set `BASE_URL` in `.env`. `.env` stays gitignored.

### Run from the editor

After the extension is installed, open the Testing view, select the `chromium` project, and run `tests/smoke.spec.ts`. Use the extension’s **Show trace viewer** action on a failed run.

### Run from the terminal

From `playwright/`:

```bash
# Full suite (currently the local smoke test)
npm test

# Same smoke test, headed Chromium
npm run test:headed

# Open the last HTML report
npm run test:report

# Lint and typecheck
npm run lint
npm run typecheck
```

`npm run test:batch` is a placeholder. It exits without running cases because no replacement site or approved batch exists yet.

## Configuration

[`playwright.config.ts`](playwright.config.ts) sets:

- Optional `baseURL` from `BASE_URL` after a site is chosen
- Chromium for local runs
- Retries off locally (`retries: 0`; CI uses one retry)
- Trace and screenshot on failure
- HTML reporter

## CI

GitHub Actions workflow [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml) runs on pull requests and nightly. It installs Node and Playwright Chromium, then lints, typechecks, and runs the local smoke suite. The HTML report and traces are uploaded as artifacts.
