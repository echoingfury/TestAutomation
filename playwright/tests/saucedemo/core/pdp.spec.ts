import { expect, test } from "@playwright/test";
import {
  sauceDemoPassword,
  sauceLabsBackpack,
  standardProducts,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { HeaderPage } from "../../../src/pages/header.page.js";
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

test(
  "SD-CORE-014 Details page add and remove update the cart",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-014" },
  },
  async ({ page }) => {
    // Linked test area: SD-PDP
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const headerPage = new HeaderPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await inventoryPage.openProductByName(sauceLabsBackpack.name);
    await expect(page).toHaveURL(
      new RegExp(`${sauceLabsBackpack.detailsUrl.replace("?", "\\?")}$`),
    );
    await expect(productDetailsPage.backToProductsButton).toBeVisible();
    await expect(productDetailsPage.name).toHaveText(sauceLabsBackpack.name);

    await productDetailsPage.addToCart();
    await expect(productDetailsPage.removeButton).toBeVisible();
    await expect(headerPage.cartBadge).toHaveText("1");

    await productDetailsPage.removeFromCart();
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await expect(headerPage.cartBadge).toHaveCount(0);
  },
);

test(
  "SD-CORE-015 Back to products returns to the inventory",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-015" },
  },
  async ({ page }) => {
    // Linked test area: SD-PDP
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.openProductByName(sauceLabsBackpack.name);
    await expect(page).toHaveURL(
      new RegExp(`${sauceLabsBackpack.detailsUrl.replace("?", "\\?")}$`),
    );
    await expect(productDetailsPage.backToProductsButton).toBeVisible();
    await expect(productDetailsPage.name).toHaveText(sauceLabsBackpack.name);

    await productDetailsPage.backToProducts();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.heading).toHaveText("Products");
  },
);
