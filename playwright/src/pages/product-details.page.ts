import { type Locator, type Page } from "@playwright/test";

export class ProductDetailsPage {
  readonly page: Page;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name = page.locator('[data-test="inventory-item-name"]');
    this.description = page.locator('[data-test="inventory-item-desc"]');
    this.price = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = page.getByRole("button", { name: "Add to cart" });
    this.backToProductsButton = page.getByRole("button", {
      name: "Back to products",
    });
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
