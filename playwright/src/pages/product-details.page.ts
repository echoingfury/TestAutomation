import { type Locator, type Page } from "@playwright/test";

export class ProductDetailsPage {
  readonly page: Page;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backToProductsButton = page.getByRole("button", {
      name: "Back to products",
    });
    const detailsPage = page.locator("body").filter({
      has: this.backToProductsButton,
    });
    this.name = detailsPage.locator('[data-test="inventory-item-name"]');
    this.description = detailsPage.locator('[data-test="inventory-item-desc"]');
    this.price = detailsPage.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = detailsPage.getByRole("button", {
      name: "Add to cart",
    });
    this.removeButton = detailsPage.getByRole("button", { name: "Remove" });
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
