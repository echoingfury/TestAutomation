import { expect, test } from "@playwright/test";
import {
  sauceDemoPassword,
  sauceLabsBackpack,
  sauceLabsBikeLight,
  sauceLabsOnesie,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { CartPage } from "../../../src/pages/cart.page.js";
import { HeaderPage } from "../../../src/pages/header.page.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-016 Cart shows two added products",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-016" },
  },
  async ({ page }) => {
    // Linked test area: SD-CART
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const expectedProducts = [sauceLabsBackpack, sauceLabsOnesie];

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(headerPage.cartBadge).toHaveText("2");
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.items).toHaveCount(expectedProducts.length);

    for (const product of expectedProducts) {
      const line = cartPage.itemByName(product.name);
      await expect(line).toHaveCount(1);
      await expect(cartPage.itemQuantity(line)).toHaveText("1");
      await expect(cartPage.itemDescription(line)).toHaveText(product.description);
      await expect(cartPage.itemPrice(line)).toHaveText(product.price);
      await expect(cartPage.removeButton(line)).toBeVisible();
    }

    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  },
);

test(
  "SD-CORE-017 Remove one cart line keeps the other",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-017" },
  },
  async ({ page }) => {
    // Linked test area: SD-CART
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsBikeLight.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await expect(headerPage.cartBadge).toHaveText("3");

    await headerPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.items).toHaveCount(3);

    await cartPage.removeProductByName(sauceLabsBikeLight.name);

    await expect(cartPage.itemByName(sauceLabsBikeLight.name)).toHaveCount(0);
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);
    await expect(cartPage.items).toHaveCount(2);
    await expect(headerPage.cartBadge).toHaveText("2");
  },
);

test(
  "SD-CORE-018 Continue Shopping returns to the inventory and keeps the cart",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-018" },
  },
  async ({ page }) => {
    // Linked test area: SD-CART
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveText("2");
    await expect(
      inventoryPage.removeButton(inventoryPage.itemByName(sauceLabsBackpack.name)),
    ).toBeVisible();
    await expect(
      inventoryPage.removeButton(inventoryPage.itemByName(sauceLabsOnesie.name)),
    ).toBeVisible();
    await expect(
      inventoryPage.addToCart(inventoryPage.itemByName(sauceLabsBikeLight.name)),
    ).toBeVisible();
  },
);

test(
  "SD-CORE-019 Empty cart still offers Continue Shopping and Checkout",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-019" },
  },
  async ({ page }) => {
    // Linked test area: SD-CART
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await headerPage.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  },
);
