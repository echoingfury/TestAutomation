import { expect, test } from "@playwright/test";
import {
  inventorySort,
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
