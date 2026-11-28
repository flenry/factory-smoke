import { expect, test } from '@playwright/test';

test('the home page loads and its health check is OK', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'factory-smoke' })).toBeVisible();
  await page.getByRole('link', { name: 'Open health check' }).click();
  await expect(page).toHaveURL(/\/api\/health$/);
  const response = await request.get('/api/health');
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ status: 'ok', commit: expect.stringMatching(/\S/) });
});

// Smoke test of the factory rollback: fails only against the public HTTPS site, after promotion.
test('public verification failure (rollback drill)', async () => {
  expect(process.env.BASE_URL ?? '').not.toMatch(/^https:/);
});
