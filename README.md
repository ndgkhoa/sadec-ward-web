# sadec-ward-web

[![CI](https://img.shields.io/github/actions/workflow/status/ndgkhoa/sadec-ward-web/ci.yml?branch=main&label=CI&logo=githubactions&logoColor=white)](https://github.com/ndgkhoa/sadec-ward-web/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ndgkhoa/sadec-ward-web?sort=semver&label=Release&color=orange)](https://github.com/ndgkhoa/sadec-ward-web/releases)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

A **scroll-driven day in Sa Đéc**, Đồng Tháp, told in Vietnamese. Pick a flower pot, put it on the
back of a bicycle and scroll: the day moves from the flower village at dawn to the park at sunset.
At the end, send the same pot to someone as a Tết greeting.

> In development. The site foundation is ready; the scenes below are being built.

---

## The Route

| Time  | Stop                        | What happens                                   |
| ----- | --------------------------- | ---------------------------------------------- |
| 06:00 | Tân Quy Đông flower village | Pick a pot; see the racks in the flood season  |
| 08:00 | Hủ tiếu breakfast           | A bowl of noodles and the rice flour behind it |
| 09:00 | Sa Đéc market               | The morning market                             |
| 10:00 | Huỳnh Thủy Lê old house     | The house known from _The Lover_               |
| 11:00 | Kiến An Cung temple         | The Fujian community temple                    |
| 17:00 | Sa Đéc park                 | Sunset, then send the pot as a greeting link   |

---

## Stack

**Site:** Astro 7 (static output) · TypeScript 6 (`strictest`) · plain CSS · scroll-driven animations

**Quality:** Biome · Knip · Vitest · Playwright + axe-core

**Workflow:** pnpm · Lefthook · commitlint · release-please · Renovate · GitHub Actions

**Hosting:** Cloudflare Workers Static Assets · `cf` CLI · Cloudflare Web Analytics (cookie-free)

---

## Getting Started

Requires **pnpm 12**. It downloads **Node.js 26** for the project by itself.

```bash
pnpm install
pnpm run dev            # http://localhost:4321
```

Optional `.env` (see `.env.example`):

```bash
SITE_URL=https://sadec-ward.<subdomain>.workers.dev
PUBLIC_CF_WEB_ANALYTICS_TOKEN=
```

The end-to-end tests need a browser once: `pnpm exec playwright install chromium`.

### Scripts

| Script                         | What it does                                |
| ------------------------------ | ------------------------------------------- |
| `pnpm run dev`                 | Dev server with HMR                         |
| `pnpm run build`               | `astro check`, then static build to `dist/` |
| `pnpm run preview`             | Serve the built site                        |
| `pnpm run check` / `check:fix` | Biome lint + format (and fix)               |
| `pnpm run typecheck`           | `astro check` for `.ts` and `.astro`        |
| `pnpm run knip`                | Unused files, exports and dependencies      |
| `pnpm run test`                | Vitest unit tests                           |
| `pnpm run e2e`                 | Build, then Playwright on the built site    |
| `pnpm run deploy`              | Deploy `dist/` to Cloudflare                |
| `pnpm run deploy:preview`      | Deploy `dist/` to a preview address         |

---

## Project Structure

```
src/
├── pages/          index.astro, 404.astro, robots.txt.ts
├── layouts/        base-layout.astro (head, meta, fonts, analytics)
├── components/     cloudflare-web-analytics.astro
└── styles/         global.css
public/             icons, _headers (security and cache headers)
tests/e2e/          home, 404, accessibility, metadata, content security policy
```

---

## Documentation

- **[Tooling Decisions](docs/tooling-decisions.md)**: why each tool was chosen, and what it was compared with
- **[Deployment Guide](docs/deployment-guide.md)**: GitHub Actions to Cloudflare, previews, releases, rollback
- **[Commit Conventions](docs/commit-conventions.md)**: types, scopes and how they set the version

---

## License

[MIT](LICENSE) © 2026 ndgkhoa
