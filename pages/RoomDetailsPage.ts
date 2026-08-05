import { expect, Locator, Page } from "@playwright/test";

export class RoomDetailsPage {
  constructor(private readonly page: Page) {}

  get reserveNowButton(): Locator {
    return this.page.getByRole("button", { name: "Reserve Now" });
  }

  get priceSummaryHeading(): Locator {
    return this.page.getByRole("heading", { name: /Price Summary/i });
  }

  get totalPrice(): Locator {
    return this.page.getByText("Total");
  }

  async selectBookingDates(daysAfterToday: number = 3): Promise<void> {

    const today = new Date();
    const checkInDay = today.getDate().toString().padStart(2, '0');

    const checkout = new Date(today);
    checkout.setDate(today.getDate() + daysAfterToday);

    const checkOutDay = checkout.getDate().toString().padStart(2, '0');

    await this.page
        .getByRole('button', { name: checkInDay })
        .first()
        .click();

    await this.page
        .getByRole('button', { name: checkOutDay })
        .first()
        .click();
}

  async getBookingSummary(): Promise<string> {
    await expect(this.priceSummaryHeading).toBeVisible();

    return (await this.page.locator("body").textContent()) ?? "";
  }
}
