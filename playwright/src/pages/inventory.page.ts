import { type Locator, type Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly sort: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.sort = page.locator('[data-test="product-sort-container"]');
    this.items = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async selectSort(label: string): Promise<void> {
    await this.sort.selectOption({ label });
  }

  itemName(item: Locator): Locator {
    return item.locator('[data-test="inventory-item-name"]');
  }

  itemDescription(item: Locator): Locator {
    return item.locator('[data-test="inventory-item-desc"]');
  }

  itemPrice(item: Locator): Locator {
    return item.locator('[data-test="inventory-item-price"]');
  }

  addToCart(item: Locator): Locator {
    return item.getByRole("button", { name: "Add to cart" });
  }

  removeButton(item: Locator): Locator {
    return item.getByRole("button", { name: "Remove" });
  }

  itemByName(name: string): Locator {
    return this.items.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async addProductByName(name: string): Promise<void> {
    await this.addToCart(this.itemByName(name)).click();
  }

  async openProductByName(name: string): Promise<void> {
    await this.itemNames.getByText(name, { exact: true }).click();
  }

  async openProductByImage(name: string): Promise<void> {
    await this.page.getByRole("img", { name, exact: true }).click();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }
}
