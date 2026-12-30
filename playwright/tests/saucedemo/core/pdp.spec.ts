import { expect, test } from "@playwright/test";
import {
  sauceDemoPassword,
  standardProducts,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";
import { ProductDetailsPage } from "../../../src/pages/product-details.page.js";

test(
  "SD-CORE-012 Product name opens the matching details page",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-012" },
  },
  async ({ page }) => {
    // Linked test area: SD-PDP
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    for (const product of standardProducts) {
      await expect(inventoryPage.heading).toHaveText("Products");
      await inventoryPage.openProductByName(product.name);

      await expect(page).toHaveURL(
        new RegExp(`${product.detailsUrl.replace("?", "\\?")}$`),
      );
      await expect(productDetailsPage.backToProductsButton).toBeVisible();
      await expect(productDetailsPage.name).toHaveText(product.name);
      await expect(productDetailsPage.description).toHaveText(product.description);
      await expect(productDetailsPage.price).toHaveText(product.price);
      await expect(productDetailsPage.addToCartButton).toBeVisible();

      await productDetailsPage.backToProducts();
    }
  },
);

test(
  "SD-CORE-013 Product image opens the matching details page",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-013" },
  },
  async ({ page }) => {
    // Linked test area: SD-PDP
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    for (const product of standardProducts) {
      await expect(inventoryPage.heading).toHaveText("Products");
      await inventoryPage.openProductByImage(product.name);

      await expect(page).toHaveURL(
        new RegExp(`${product.detailsUrl.replace("?", "\\?")}$`),
      );
      await expect(productDetailsPage.backToProductsButton).toBeVisible();
      await expect(productDetailsPage.name).toHaveText(product.name);
      await expect(productDetailsPage.price).toHaveText(product.price);

      await productDetailsPage.backToProducts();
    }
  },
);
