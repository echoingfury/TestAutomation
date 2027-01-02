import { type Locator, type Page } from "@playwright/test";

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly items: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
  }

  itemByName(name: string): Locator {
    return this.items.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
