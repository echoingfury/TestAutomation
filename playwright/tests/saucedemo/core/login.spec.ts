import { expect, test } from "@playwright/test";
import {
  lockedOutUser,
  loginErrors,
  sauceDemoPassword,
  standardUser,
  unknownUser,
  wrongPassword,
} from "../../../src/data/saucedemo.js";
import { LoginPage } from "../../../src/pages/login.page.js";

test(
  "SD-CORE-001 Empty login shows username required",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-001" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.usernameRequired);
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(page.getByText("Products", { exact: true })).toHaveCount(0);
  },
);

test(
  "SD-CORE-002 Password only shows username required",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-002" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.username).toHaveValue("");
    await loginPage.fillPassword(sauceDemoPassword);
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.usernameRequired);
    await expect(page).not.toHaveURL(/inventory\.html/);
  },
);

test(
  "SD-CORE-003 Username only shows password required",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-003" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await loginPage.fillUsername(standardUser);
    await expect(loginPage.password).toHaveValue("");
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.passwordRequired);
    await expect(page).not.toHaveURL(/inventory\.html/);
  },
);

test(
  "SD-CORE-004 Wrong password is refused",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-004" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await loginPage.fillUsername(standardUser);
    await loginPage.fillPassword(wrongPassword);
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.credentialsMismatch);
    await expect(page).not.toHaveURL(/inventory\.html/);
  },
);

test(
  "SD-CORE-005 Unknown username is refused",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-005" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await loginPage.fillUsername(unknownUser);
    await loginPage.fillPassword(sauceDemoPassword);
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.credentialsMismatch);
    await expect(page).not.toHaveURL(/inventory\.html/);
  },
);

test(
  "SD-CORE-006 locked_out_user cannot log in",
  {
    tag: "@core",
    annotation: { type: "case", description: "SD-CORE-006" },
  },
  async ({ page }) => {
    // Linked test area: SD-LOGIN
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await loginPage.fillUsername(lockedOutUser);
    await loginPage.fillPassword(sauceDemoPassword);
    await loginPage.submit();

    await expect(loginPage.error).toHaveText(loginErrors.lockedOut);
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(page.getByText("Products", { exact: true })).toHaveCount(0);
  },
);
