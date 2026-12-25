# Tooling decisions

Checked on 2026-12-25 against official docs and 93 open-source Astro sites configured for Cloudflare.

| Need            | Choice                       | Sites        | Compared with                                | Why                                                                                       |
| --------------- | ---------------------------- | ------------ | -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Framework       | Astro 7, static output       | 93           | Next.js, SvelteKit                           | Content site, no client framework needed                                                  |
| Scroll motion   | CSS scroll-driven animations | not measured | GSAP, Motion, Lenis                          | Native since Chrome 115, Safari 26, Firefox 159; GSAP only for a scene CSS cannot express |
| Styling         | Scoped CSS in Astro          | not measured | Tailwind (50)                                | Mostly SVG scenes, little UI                                                              |
| Package manager | pnpm 12                      | 36           | npm (44), Bun (13)                           | Used by the Astro team; `cf` does not run on Bun                                          |
| Runtime         | Node.js 26                   | not measured | Node.js 24                                   | Active LTS since 2026-10-28, supported until 2029-04                                      |
| Types           | TypeScript 6, `astro check`  | 55           | TypeScript 7                                 | `astro check` accepts TypeScript 5 and 6 only                                             |
| Lint and format | Biome                        | 13           | Prettier (26), ESLint (16)                   | One tool for every file type, `.astro` included                                           |
| Unit tests      | Vitest                       | 16           | Jest (0)                                     | `getViteConfig()` from the Astro docs                                                     |
| Browser tests   | Playwright, axe              | 16, 6        | Cypress (0)                                  | Runs on the production build                                                              |
| Git hooks       | Lefthook, commitlint         | 4, 2         | Husky (5)                                    | One config file, no lint-staged                                                           |
| Unused code     | Knip                         | 5            | not compared                                 | Light                                                                                     |
| Releases        | release-please               | 1            | semantic-release (3), Changesets, release-it | Merging its pull request releases; no package to install                                  |
| Deploy          | `cf`, Workers Builds         | 3, unknown   | Wrangler (74), GitHub Actions (21)           | Cloudflare and Astro docs now lead with `cf`; Workers Builds gives branch previews        |
| Deploy          | Wrangler, Workers Builds     | 74, unknown  | `cf` (3), GitHub Actions (21)                | Automatic deploys and branch previews                                                     |

## Usage notes

- Biome's `.astro` formatting is officially experimental. If an upgrade breaks it, use Prettier with `prettier-plugin-astro` for `.astro` only.
- pnpm blocks install scripts that are not listed in `allowBuilds`. The three listed packages ship prebuilt binaries, so they stay `false`.
- CSP blocks inline `style` attributes. Use classes or SVG attributes.
- Declare `animation-timeline` after the `animation` shorthand, inside `@supports`, and switch it off for `prefers-reduced-motion`.
- `pnpm run e2e` builds first and uses port 4329, so it never tests an old build or a running dev server.
- The build fails on Cloudflare when `SITE_URL` is missing, because canonical links would point to localhost.
- `ASTRO_PREVIEW_BACKGROUND=0` in the Playwright config keeps `astro preview` in the foreground when an AI agent runs the tests.
- `vite` is a direct dependency because `astro.config.ts` uses `loadEnv` to read `SITE_URL` from `.env`.
- `cf` reached 1.0 in December 2026, so few projects use it yet. `cf deploy <directory>` uploads the finished Astro build.
- `devEngines.runtime` makes pnpm run every script on Node.js 26, whatever version the shell uses. Keep it in step with `.nvmrc`, which Cloudflare reads, and with the `runtime` input in `ci.yml`.
