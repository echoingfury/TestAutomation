# Playwright project

Playwright Test project in TypeScript.

The previous nopCommerce target and test-plan documents were removed. A replacement site has not been chosen. The current suite is a local smoke test that opens an in-memory page, so install, lint, typecheck, and CI can still run.

There is no database in this project.

The preferred way to run these tests is from Cursor, using Playwright Test in the Testing sidebar. Terminal commands remain available as a secondary path.

## Prerequisites

- Node.js 20 or later
- npm
- Git
- Cursor, with the editor open

## Local setup

1. Clone the repository and open the **repository root** in Cursor.
2. Install the recommended **Playwright Test for VS Code** extension (`ms-playwright.playwright`). Cursor prompts for it from [`.vscode/extensions.json`](../.vscode/extensions.json). The same recommendation is in [`playwright/.vscode/extensions.json`](.vscode/extensions.json) if you open the `playwright/` folder instead.
3. In a terminal, use `playwright/` as the working directory:

```bash
cd playwright
cp .env.example .env
npm install
npx playwright install chromium
```

4. After a replacement site is chosen, set `BASE_URL` in `.env`. `.env` stays gitignored.

The Playwright Test project lives in `playwright/`. Install, browser download, and terminal runs all use that folder as the working directory. The config file is [`playwright.config.ts`](playwright.config.ts).

## Run from Cursor

This is the preferred run path. Playwright Test is the runner.

1. Finish the local setup above so `playwright/node_modules` and Chromium are installed.
2. Open the Testing sidebar (the flask icon in the activity bar).
3. In the Playwright section of that sidebar, select the `chromium` project.
4. Run `tests/smoke.spec.ts`, or the test **local Playwright smoke page opens**. You can also use the play button beside the test in the editor.
5. A failed run can be inspected with **Show Trace Viewer** in the Playwright sidebar.

If the Testing sidebar does not list the smoke test, reload the Cursor window after the extension and `npm install` are in place. Opening the `playwright/` folder as the workspace is the other supported layout; the working directory is then already `playwright/`.

## Run from the terminal

Secondary path. From `playwright/`:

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

## Authoring SauceDemo tests

Write SauceDemo specs, page objects, and case-ID traces as described in [`docs/playwright-test-authoring.md`](../docs/playwright-test-authoring.md). Prefer running those tests from the Cursor Testing sidebar. Leave the editor run setup unchanged when adding a test.
