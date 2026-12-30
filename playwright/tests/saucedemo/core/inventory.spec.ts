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
  "SD-CORE-007 Inventory lists the six standard products",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-007" },
  },
  async ({ page }) => {
    // Linked test area: SD-INVENTORY
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(inventoryPage.sort.locator("option:checked")).toHaveText(
      inventorySort.nameAscending,
    );
    await expect(inventoryPage.items).toHaveCount(standardProducts.length);
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    for (const [index, product] of standardProducts.entries()) {
      const card = inventoryPage.items.nth(index);
      await expect(inventoryPage.itemName(card)).toHaveText(product.name);
      await expect(inventoryPage.itemDescription(card)).toHaveText(product.description);
      await expect(inventoryPage.itemPrice(card)).toHaveText(product.price);
      await expect(inventoryPage.addToCart(card)).toBeVisible();
    }
  },
);
