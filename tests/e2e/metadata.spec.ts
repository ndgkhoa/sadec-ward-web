import { expect, test } from '@playwright/test';

test('describes the page for search and link previews', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Sa Đéc/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Sa Đéc/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https?:\/\/[^/]+\/$/,
  );
});

test('serves every icon the page links to', async ({ page, request }) => {
  await page.goto('/');
  const icons = page.locator('link[rel="icon"], link[rel="apple-touch-icon"]');
  await expect(icons).toHaveCount(3);
  for (const icon of await icons.all()) {
    const response = await request.get((await icon.getAttribute('href')) ?? '');
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('image/');
  }
});

test('points crawlers to a sitemap that exists', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap-index\.xml$/m);
  const sitemap = await request.get('/sitemap-index.xml');
  expect(sitemap.ok()).toBe(true);
});
