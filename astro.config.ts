import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';
import { loadEnv } from 'vite';

const { SITE_URL } = loadEnv(process.env['NODE_ENV'] ?? 'production', process.cwd(), '');

if (process.env['WORKERS_CI'] && !SITE_URL) {
  throw new Error('Set the SITE_URL build variable in Cloudflare Workers Builds.');
}

export default defineConfig({
  site: SITE_URL || 'http://localhost:4321',
  integrations: [sitemap()],
  markdown: {
    syntaxHighlight: false,
  },
  fonts: [
    {
      name: 'Phudu',
      cssVariable: '--font-display',
      provider: fontProviders.fontsource(),
      weights: [700],
      styles: ['normal'],
      subsets: ['latin', 'vietnamese'],
      fallbacks: ['sans-serif'],
    },
    {
      name: 'Be Vietnam Pro',
      cssVariable: '--font-body',
      provider: fontProviders.fontsource(),
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin', 'vietnamese'],
      fallbacks: ['sans-serif'],
    },
  ],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "connect-src 'self' https://cloudflareinsights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com'],
      },
    },
  },
  env: {
    schema: {
      PUBLIC_CF_WEB_ANALYTICS_TOKEN: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
    },
  },
});
