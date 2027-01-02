import { type Locator, type Page } from "@playwright/test";

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly items: Locator;
  readonly payment: Locator;
  readonly shipping: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
    this.payment = page.locator('[data-test="payment-info-value"]');
    this.shipping = page.locator('[data-test="shipping-info-value"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
  }

  itemByName(name: string): Locator {
    return this.items.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  itemPrice(item: Locator): Locator {
    return item.locator('[data-test="inventory-item-price"]');
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
