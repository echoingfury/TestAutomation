import { expect, test } from "@playwright/test";
import {
  backpackOnesieTotals,
  bikeLightTotals,
  checkoutCopy,
  onesieTotals,
  checkoutErrors,
  checkoutShopper,
  sauceDemoPassword,
  sauceLabsBackpack,
  sauceLabsBikeLight,
  sauceLabsOnesie,
  standardUser,
} from "../../../src/data/saucedemo.js";
import { CartPage } from "../../../src/pages/cart.page.js";
import { CheckoutInformationPage } from "../../../src/pages/checkout-information.page.js";
import { CheckoutOverviewPage } from "../../../src/pages/checkout-overview.page.js";
import { HeaderPage } from "../../../src/pages/header.page.js";
import { InventoryPage } from "../../../src/pages/inventory.page.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-020 Checkout requires First Name",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-020" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveCount(0);

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);

    await cartPage.checkout();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );
    await expect(checkoutInformationPage.error).toHaveText(
      checkoutErrors.firstNameRequired,
    );
  },
);

test(
  "SD-CORE-021 Checkout requires Last Name",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-021" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );
    await expect(checkoutInformationPage.error).toHaveText(
      checkoutErrors.lastNameRequired,
    );
  },
);

test(
  "SD-CORE-022 Checkout requires Postal Code",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-022" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.fillLastName(checkoutShopper.lastName);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );
    await expect(checkoutInformationPage.error).toHaveText(
      checkoutErrors.postalCodeRequired,
    );
  },
);

test(
  "SD-CORE-023 Cancel on checkout information returns to the cart",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-023" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsBikeLight.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsBikeLight.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.cancel();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsBikeLight.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);
    await expect(cartPage.items).toHaveCount(3);
  },
);

test(
  "SD-CORE-024 Cancel on overview returns to the inventory and keeps the cart",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-024" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsBikeLight.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsBikeLight.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.fillLastName(checkoutShopper.lastName);
    await checkoutInformationPage.fillPostalCode(checkoutShopper.postalCode);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.heading).toHaveText("Checkout: Overview");
    await expect(
      checkoutOverviewPage.itemByName(sauceLabsBackpack.name),
    ).toHaveCount(1);
    await expect(
      checkoutOverviewPage.itemByName(sauceLabsBikeLight.name),
    ).toHaveCount(1);
    await expect(
      checkoutOverviewPage.itemByName(sauceLabsOnesie.name),
    ).toHaveCount(1);

    await checkoutOverviewPage.cancel();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toHaveText("Products");
    await expect(headerPage.cartBadge).toHaveText("3");
    await expect(
      inventoryPage.removeButton(inventoryPage.itemByName(sauceLabsBackpack.name)),
    ).toBeVisible();
    await expect(
      inventoryPage.removeButton(
        inventoryPage.itemByName(sauceLabsBikeLight.name),
      ),
    ).toBeVisible();
    await expect(
      inventoryPage.removeButton(inventoryPage.itemByName(sauceLabsOnesie.name)),
    ).toBeVisible();
  },
);

test(
  "SD-CORE-025 Overview totals for Backpack plus Onesie match the recorded baseline",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-025" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const headerPage = new HeaderPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBackpack.name);
    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBackpack.name)).toHaveCount(1);
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);
    await expect(cartPage.items).toHaveCount(2);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.fillLastName(checkoutShopper.lastName);
    await checkoutInformationPage.fillPostalCode(checkoutShopper.postalCode);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.heading).toHaveText("Checkout: Overview");
    await expect(checkoutOverviewPage.items).toHaveCount(2);
    await expect(
      checkoutOverviewPage.itemByName(sauceLabsBackpack.name),
    ).toHaveCount(1);
    await expect(
      checkoutOverviewPage.itemByName(sauceLabsOnesie.name),
    ).toHaveCount(1);
    await expect(checkoutOverviewPage.payment).toHaveText(checkoutCopy.payment);
    await expect(checkoutOverviewPage.shipping).toHaveText(checkoutCopy.shipping);
    await expect(checkoutOverviewPage.itemTotal).toHaveText(
      `Item total: ${backpackOnesieTotals.itemTotal}`,
    );
    await expect(checkoutOverviewPage.tax).toHaveText(
      `Tax: ${backpackOnesieTotals.tax}`,
    );
    await expect(checkoutOverviewPage.total).toHaveText(
      `Total: ${backpackOnesieTotals.total}`,
    );
  },
);

test(
  "SD-CORE-026 Overview totals for Onesie match the recorded baseline",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-026" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const headerPage = new HeaderPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsOnesie.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsOnesie.name)).toHaveCount(1);
    await expect(cartPage.items).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.fillLastName(checkoutShopper.lastName);
    await checkoutInformationPage.fillPostalCode(checkoutShopper.postalCode);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.heading).toHaveText("Checkout: Overview");
    await expect(checkoutOverviewPage.items).toHaveCount(1);
    const onesieLine = checkoutOverviewPage.itemByName(sauceLabsOnesie.name);
    await expect(onesieLine).toHaveCount(1);
    await expect(checkoutOverviewPage.itemPrice(onesieLine)).toHaveText(
      sauceLabsOnesie.price,
    );
    await expect(checkoutOverviewPage.itemTotal).toHaveText(
      `Item total: ${onesieTotals.itemTotal}`,
    );
    await expect(checkoutOverviewPage.tax).toHaveText(`Tax: ${onesieTotals.tax}`);
    await expect(checkoutOverviewPage.total).toHaveText(
      `Total: ${onesieTotals.total}`,
    );
  },
);

test(
  "SD-CORE-027 Overview totals for Bike Light match the recorded baseline",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-027" },
  },
  async ({ page }) => {
    // Linked test area: SD-CHECKOUT
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const headerPage = new HeaderPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    await loginPage.open();
    await loginPage.login(standardUser, sauceDemoPassword);
    await expect(inventoryPage.heading).toHaveText("Products");

    await inventoryPage.addProductByName(sauceLabsBikeLight.name);
    await headerPage.openCart();
    await expect(cartPage.heading).toHaveText("Your Cart");
    await expect(cartPage.itemByName(sauceLabsBikeLight.name)).toHaveCount(1);
    await expect(cartPage.items).toHaveCount(1);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.heading).toHaveText(
      "Checkout: Your Information",
    );

    await checkoutInformationPage.fillFirstName(checkoutShopper.firstName);
    await checkoutInformationPage.fillLastName(checkoutShopper.lastName);
    await checkoutInformationPage.fillPostalCode(checkoutShopper.postalCode);
    await checkoutInformationPage.continue();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.heading).toHaveText("Checkout: Overview");
    await expect(checkoutOverviewPage.items).toHaveCount(1);
    const bikeLightLine = checkoutOverviewPage.itemByName(
      sauceLabsBikeLight.name,
    );
    await expect(bikeLightLine).toHaveCount(1);
    await expect(checkoutOverviewPage.itemPrice(bikeLightLine)).toHaveText(
      sauceLabsBikeLight.price,
    );
    await expect(checkoutOverviewPage.itemTotal).toHaveText(
      `Item total: ${bikeLightTotals.itemTotal}`,
    );
    await expect(checkoutOverviewPage.tax).toHaveText(
      `Tax: ${bikeLightTotals.tax}`,
    );
    await expect(checkoutOverviewPage.total).toHaveText(
      `Total: ${bikeLightTotals.total}`,
    );
  },
);
