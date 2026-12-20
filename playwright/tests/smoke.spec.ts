import { expect, test } from "@playwright/test";

test("storefront home opens", async ({ page }) => {
  const response = await page.goto("/");

  expect(response, "storefront home should return a response").not.toBeNull();
  await expect(page).toHaveTitle(/nopCommerce demo store/i);
  await expect(page.getByText(/welcome to our store/i)).toBeVisible();
});
