# Deployment guide

The site is static and runs on Cloudflare Workers Static Assets. Cloudflare Workers Builds deploys it from GitHub with the `cf` CLI.

## First setup

1. In the Cloudflare dashboard open **Compute > Workers & Pages > Create application**, then import the GitHub repository.
2. Keep the Worker name `sadec-ward`, the same as in `cloudflare.config.ts`.
3. Set the commands:

   | Setting           | Value                     |
   | ----------------- | ------------------------- |
   | Production branch | `main`                    |
   | Build command     | `pnpm run build`          |
   | Deploy command    | `pnpm run deploy`         |
   | Preview command   | `pnpm run deploy:preview` |

4. Add the build variable `SITE_URL` with the public address. `PUBLIC_CF_WEB_ANALYTICS_TOKEN` is optional.
5. In GitHub, protect `main` and require both CI jobs. Workers Builds does not wait for GitHub Actions, so this is what stops a failing change from going live.

Cloudflare reads the pnpm version from `packageManager` and the Node.js version from `.nvmrc`.

## Check before a deploy

```bash
pnpm run build
pnpm run deploy --dry-run
```

## Releases

release-please keeps one pull request open with the next version and its changelog. Merge it when you want to release: it tags the commit and creates the GitHub Release. The first version is 1.0.0. The site itself deploys on every merge to `main`, release or not.

It needs its own token, because GitHub does not start CI on pull requests made with the default one:

1. In GitHub open **Settings > Developer settings > Personal access tokens > Fine-grained tokens** and generate a token for this repository only.
2. Give it **Contents**, **Issues** and **Pull requests**: read and write.
3. In the repository open **Settings > Secrets and variables > Actions** and save it as `RELEASE_PLEASE_TOKEN`.

The Release workflow fails until this secret exists, and again when the token expires.

## Rollback

In the Cloudflare dashboard open **Workers & Pages**, select the Worker, then **Deployments**. Open the three-dot menu of an earlier version and select **Rollback**.
