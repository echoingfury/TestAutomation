import { expect, test } from "@playwright/test";
import {
  sauceDemoPassword,
  sauceDemoUrl,
  sauceLabsBackpack,
  sauceLabsOnesie,
  sauceLabsUrl,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { CartPage } from "../../../src/pages/cart.page.js";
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

test(
  "SD-CORE-029 All Items returns to the inventory",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-029" },
  },
  async ({ page }) => {
    // Linked test area: SD-MENU
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await headerPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.heading).toHaveText("Your Cart");

    await headerPage.openMenu();
    await headerPage.openAllItems();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.heading).toHaveText("Products");
  },
);

test(
  "SD-CORE-030 Close Menu dismisses the menu",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-030" },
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
    await expect(headerPage.closeMenuButton).toBeVisible();

    await headerPage.closeMenu();

    await expect(headerPage.closeMenuButton).toBeHidden();
    await expect(headerPage.allItems).toBeHidden();
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(
      inventoryPage.addToCart(inventoryPage.itemByName(sauceLabsBackpack.name)),
    ).toBeVisible();

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await expect(
      inventoryPage.removeButton(
        inventoryPage.itemByName(sauceLabsBackpack.name),
      ),
    ).toBeVisible();
    await expect(headerPage.cartBadge).toHaveText("1");
  },
);

test(
  "SD-CORE-031 About points at the Sauce Labs site",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-031" },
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
    await expect(headerPage.about).toBeVisible();
    await expect(headerPage.about).toHaveAttribute("href", sauceLabsUrl);
  },
);

test(
  "SD-CORE-032 Reset App State clears the cart",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-032" },
  },
  async ({ page }) => {
    // Linked test area: SD-MENU
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await expect(headerPage.cartBadge).toHaveText("2");

    await headerPage.openMenu();
    await headerPage.clickResetAppState();
    await headerPage.closeMenu();

    await expect(headerPage.cartBadge).toHaveCount(0);

    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.items).toHaveCount(0);

    await cartPage.continueShopping();
    await expect(inventoryPage.heading).toHaveText("Products");
    await inventoryPage.reload();
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(
      inventoryPage.addToCart(inventoryPage.itemByName(sauceLabsBackpack.name)),
    ).toBeVisible();
    await expect(
      inventoryPage.addToCart(inventoryPage.itemByName(sauceLabsOnesie.name)),
    ).toBeVisible();
  },
);

test(
  "SD-CORE-033 Logout returns to the login page",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-033" },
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
    await headerPage.clickLogout();

    await expect(page).toHaveURL(sauceDemoUrl);
    await expect(loginPage.loginButton).toBeVisible();
  },
);
