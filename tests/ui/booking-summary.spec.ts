/**
 * Scenario:
 * Verify that a guest can select booking dates and view the booking price summary.
 *
 * Why this scenario?
 * This represents the primary user journey of the application and validates
 * the integration between the booking calendar and the pricing summary.
 * Verifying this workflow provides confidence that users can successfully
 * review booking details before making a reservation.
 */

import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { RoomDetailsPage } from "../../pages/RoomDetailsPage";

test.describe("Room Booking", () => {
  test("Guest can view booking summary after selecting dates", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const roomPage = new RoomDetailsPage(page);

    await homePage.open();

    await homePage.openRoom("Single");

    await roomPage.selectBookingDates(5);
    const summary = await roomPage.getBookingSummary();

    expect(summary).toContain("Price Summary");

    expect(summary).toContain("Total");

    await expect(roomPage.reserveNowButton).toBeVisible();
  });
});
