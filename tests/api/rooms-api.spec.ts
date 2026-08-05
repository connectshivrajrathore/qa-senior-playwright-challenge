/**
 * Scenario:
 * Validate that the Rooms API returns the data required by the UI.
 *
 * Why this scenario?
 * The Rooms API is the primary data source for the booking application.
 * Verifying its response ensures room information, pricing, and metadata
 * are available before the UI consumes them.
 */


import { test, expect } from '@playwright/test';

test.describe('Rooms API', () => {

  test('GET /api/room returns all available rooms', async ({ request }) => {

    const response = await request.get('/api/room');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.rooms).toBeDefined();
    expect(Array.isArray(body.rooms)).toBeTruthy();
    expect(body.rooms.length).toBeGreaterThan(0);

    for (const room of body.rooms) {
      expect(room.roomid).toBeTruthy();
      expect(room.roomName).toBeTruthy();
      expect(room.type).toBeTruthy();
      expect(room.roomPrice).toBeGreaterThan(0);
      expect(typeof room.accessible).toBe('boolean');
      expect(Array.isArray(room.features)).toBeTruthy();
    }

  });

});