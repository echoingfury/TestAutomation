import { expect, test } from "@playwright/test";
import {
  sauceDemoPassword,
  sauceLabsBackpack,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { CartPage } from "../../../src/pages/cart.page.js";
import { HeaderPage } from "../../../src/pages/header.page.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-034 Same-context login after logout keeps the cart line",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-034" },
  },
  async ({ page }) => {
    // Linked test area: SD-SESSION
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await expect(headerPage.cartBadge).toHaveText("1");

    await headerPage.openMenu();
    await headerPage.clickLogout();
    await expect(loginPage.loginButton).toBeVisible();

    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await headerPage.openCart();

    const backpackLine = cartPage.itemByName(sauceLabsBackpack.name);
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(backpackLine).toHaveCount(1);
    await expect(cartPage.itemQuantity(backpackLine)).toHaveText("1");
    await expect(cartPage.itemPrice(backpackLine)).toHaveText(
      sauceLabsBackpack.price,
    );
  },
);
