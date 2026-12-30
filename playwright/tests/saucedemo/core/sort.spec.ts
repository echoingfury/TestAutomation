import { expect, test } from "@playwright/test";
import {
  inventorySort,
  priceHighToLowOrder,
  priceLowToHighOrder,
  sauceDemoPassword,
  standardProducts,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-008 Sort Name (A to Z)",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-008" },
  },
  async ({ page }) => {
    // Linked test area: SD-SORT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.selectSort(inventorySort.nameAscending);

    await expect(inventoryPage.itemNames).toHaveText(
      standardProducts.map((product) => product.name),
    );
  },
);

test(
  "SD-CORE-009 Sort Name (Z to A)",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-009" },
  },
  async ({ page }) => {
    // Linked test area: SD-SORT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.selectSort(inventorySort.nameDescending);

    await expect(inventoryPage.itemNames).toHaveText(
      [...standardProducts].reverse().map((product) => product.name),
    );
  },
);

test(
  "SD-CORE-010 Sort Price (low to high)",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-010" },
  },
  async ({ page }) => {
    // Linked test area: SD-SORT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const expectedProducts = priceLowToHighOrder.map((name) => {
      const product = standardProducts.find((item) => item.name === name);
      if (!product) {
        throw new Error(`Missing standard product fixture: ${name}`);
      }
      return product;
    });

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.selectSort(inventorySort.priceLowToHigh);

    await expect(inventoryPage.itemNames).toHaveText(
      expectedProducts.map((product) => product.name),
    );
    await expect(inventoryPage.itemPrices).toHaveText(
      expectedProducts.map((product) => product.price),
    );
  },
);

test(
  "SD-CORE-011 Sort Price (high to low)",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-011" },
  },
  async ({ page }) => {
    // Linked test area: SD-SORT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const expectedProducts = priceHighToLowOrder.map((name) => {
      const product = standardProducts.find((item) => item.name === name);
      if (!product) {
        throw new Error(`Missing standard product fixture: ${name}`);
      }
      return product;
    });

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.selectSort(inventorySort.priceHighToLow);

    await expect(inventoryPage.itemNames).toHaveText(
      expectedProducts.map((product) => product.name),
    );
    await expect(inventoryPage.itemPrices).toHaveText(
      expectedProducts.map((product) => product.price),
    );
  },
);
