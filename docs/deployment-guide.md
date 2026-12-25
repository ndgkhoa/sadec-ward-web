# Deployment guide

The site is static and runs on Cloudflare Workers Static Assets as the Worker `sadec-ward`. The `deploy` job in `ci.yml` publishes every push to `main` with the `cf` CLI, after all checks pass.

## First setup

1. In the Cloudflare dashboard open **Account API tokens > Create Token** and use the **Edit Cloudflare Workers** template. Limit it to this account.
2. In the GitHub repository open **Settings > Secrets and variables > Actions** and add two secrets:

   | Secret                  | Value                            |
   | ----------------------- | -------------------------------- |
   | `CLOUDFLARE_API_TOKEN`  | The token from step 1            |
   | `CLOUDFLARE_ACCOUNT_ID` | The ID of the Cloudflare account |

3. On the **Variables** tab add `SITE_URL` with the public address. `PUBLIC_CF_WEB_ANALYTICS_TOKEN` is optional and turns on Cloudflare Web Analytics.
4. Protect `main` and require both check jobs, so nothing is merged with a failing check.

The deploy job fails until both secrets and `SITE_URL` exist. The published site stays as it was.

Do not also connect the repository in Cloudflare Workers Builds, or every push deploys twice. When the site gets its own domain, change the `SITE_URL` variable.

## Deploy from a computer

```bash
pnpm exec cf auth login
SITE_URL=https://sadec-ward.<subdomain>.workers.dev pnpm run build
pnpm run deploy --dry-run
pnpm run deploy
```

Without `SITE_URL`, canonical links and the sitemap point to localhost. `pnpm run deploy:preview` publishes to a preview address instead.

## Releases

release-please keeps one pull request open with the next version and its changelog. Merge it when you want to release: it tags the commit and creates the GitHub Release. The first version is 1.0.0. The site itself deploys on every merge to `main`, release or not.

It needs its own token, because GitHub does not start CI on pull requests made with the default one:

1. In GitHub open **Settings > Developer settings > Personal access tokens > Fine-grained tokens** and generate a token for this repository only.
2. Give it **Contents**, **Issues** and **Pull requests**: read and write.
3. In the repository open **Settings > Secrets and variables > Actions** and save it as `RELEASE_PLEASE_TOKEN`.

The Release workflow fails until this secret exists, and again when the token expires.

## Rollback

In the Cloudflare dashboard open **Workers & Pages**, select the Worker, then **Deployments**. Open the three-dot menu of an earlier version and select **Rollback**.
