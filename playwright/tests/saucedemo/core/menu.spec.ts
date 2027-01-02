import { expect, test } from "@playwright/test";
import { sauceDemoPassword, standardUser } from "../../../src/data/saucedemo.js";
import { HeaderPage } from "../../../src/pages/header.page.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-028 Open Menu shows the standard items",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-028" },
  },
  async ({ page }) => {
    // Linked test area: SD-MENU
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await headerPage.openMenu();

    await expect(headerPage.allItems).toBeVisible();
    await expect(headerPage.dynamicCatalog).toBeVisible();
    await expect(headerPage.about).toBeVisible();
    await expect(headerPage.logout).toBeVisible();
    await expect(headerPage.resetAppState).toBeVisible();
  },
);
