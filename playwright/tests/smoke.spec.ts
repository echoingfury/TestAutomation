import { expect, test } from "@playwright/test";

test("local Playwright smoke page opens", async ({ page }) => {
  await page.setContent(`
    <html>
      <head><title>Playwright smoke</title></head>
      <body>
        <h1>Playwright is ready</h1>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle("Playwright smoke");
  await expect(page.getByRole("heading", { name: "Playwright is ready" })).toBeVisible();
});
