import { expect, test } from '@playwright/test';

test('an unknown address shows the 404 page and a way back', async ({ page }) => {
  const response = await page.goto('/khong-co-trang-nay');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lạc đường rồi');
  await page.getByRole('link', { name: 'Quay lại đầu đường' }).click();
  await expect(page).toHaveURL('/');
});
