import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
  await this.page.goto('/');

  await expect(
    this.page.getByRole('heading', {
      name: /Welcome to Shady Meadows B&B/i
    })
  ).toBeVisible();
}

  private roomCard(roomName: string): Locator {
    return this.page
      .locator('.room-card')
      .filter({ hasText: roomName });
  }

  async openRoom(roomName: string): Promise<void> {
    await this.roomCard(roomName)
      .getByRole('link', { name: /Book now/i })
      .click();
  }
}