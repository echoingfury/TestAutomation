import { type Locator, type Page } from "@playwright/test";

export class HeaderPage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly openMenuButton: Locator;
  readonly allItems: Locator;
  readonly dynamicCatalog: Locator;
  readonly about: Locator;
  readonly logout: Locator;
  readonly resetAppState: Locator;
  readonly closeMenuButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.openMenuButton = page.getByRole("button", { name: "Open Menu" });
    this.allItems = page.getByRole("button", { name: "All Items" });
    this.dynamicCatalog = page.getByRole("button", { name: "Dynamic Catalog" });
    this.about = page.getByRole("link", { name: "About" });
    this.logout = page.getByRole("button", { name: "Logout" });
    this.resetAppState = page.getByRole("button", { name: "Reset App State" });
    this.closeMenuButton = page.getByRole("button", { name: "Close Menu" });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
  }

  async openAllItems(): Promise<void> {
    await this.allItems.click();
  }

  async closeMenu(): Promise<void> {
    await this.closeMenuButton.click();
  }

  async clickResetAppState(): Promise<void> {
    await this.resetAppState.click();
  }

  async clickLogout(): Promise<void> {
    await this.logout.click();
  }
}
