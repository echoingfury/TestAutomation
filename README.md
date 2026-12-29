# TestAutomation

Test automation practice and projects in one repository.

| Project | Folder | Framework | Target |
| --- | --- | --- | --- |
| Playwright | [`playwright/`](playwright/) | Playwright Test, TypeScript | Site not chosen yet |
| Selenium | not started | Selenium, Python | Site not chosen yet |

The previous demo targets and test-plan documents were removed. Replacement sites have not been chosen.

The Playwright folder keeps the local TypeScript setup: install, lint, typecheck, and a local smoke test that does not depend on an external site.

The preferred way to run the Playwright smoke test is from Cursor: install the recommended **Playwright Test for VS Code** extension, then use the Testing sidebar. The Playwright working directory is `playwright/`. Terminal commands are the secondary path.

See [`playwright/README.md`](playwright/README.md) for Cursor Testing sidebar steps and the terminal commands.

SauceDemo Playwright tests follow [`docs/playwright-test-authoring.md`](docs/playwright-test-authoring.md). Cursor rules and agent skills in `.cursor/` apply that contract when tests are written or edited.
