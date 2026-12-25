import { expect, test } from '@playwright/test';

test('shows the title and introduction', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Chở một chậu hoa qua Sa Đéc');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chở một chậu hoa qua Sa Đéc');
  await expect(page.getByRole('main')).toContainText('làng hoa Tân Quy Đông');
});

test('loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(errors).toEqual([]);
});

test('uses the display font with Vietnamese glyphs', async ({ page }) => {
  await page.goto('/');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveCSS('font-family', /Phudu/);
  const loaded = await heading.evaluate(async (element) => {
    const [webFont = ''] = getComputedStyle(element).fontFamily.split(',');
    const faces = await document.fonts.load(`700 1em ${webFont}`, 'ậ');
    return faces.length;
  });
  expect(loaded).toBeGreaterThan(0);
});

for (const width of [360, 768, 1440]) {
  test(`fits a ${width}px wide screen without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(contentWidth).toBeLessThanOrEqual(width);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('is still readable', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('main')).toContainText('Sa Đéc');
  });
});
