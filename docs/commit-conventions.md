# Commit conventions

Commits follow [Conventional Commits](https://www.conventionalcommits.org). Commitlint checks them in the `commit-msg` hook and again on every pull request.

```
type(scope): what the change does
```

## Type

| Type                                | Use it for                     | Effect on the version |
| ----------------------------------- | ------------------------------ | --------------------- |
| `feat`                              | Something new for visitors     | Minor, 1.1.0          |
| `fix`                               | A problem visitors could meet  | Patch, 1.0.1          |
| `perf`                              | Faster, same behaviour         | Patch                 |
| `refactor`, `style`, `test`, `docs` | No change for visitors         | None                  |
| `build`, `ci`, `chore`              | Tools, pipelines, housekeeping | None                  |
| `revert`                            | Undo an earlier commit         | Patch                 |

Add `!` before the colon, as in `feat(greeting)!:`, when old greeting links stop working. That makes a major version.

## Scope

The scope is optional. Leave it out when the change covers the whole project or none of these fits.

| Scope                                                     | Area                                                   |
| --------------------------------------------------------- | ------------------------------------------------------ |
| `journey`                                                 | Scroll, time of day, the bicycle, moving between stops |
| `village`, `noodles`, `market`, `house`, `temple`, `park` | One stop                                               |
| `greeting`                                                | The Tết greeting and its link                          |
| `ui`                                                      | Shared layout, colours, fonts, icons                   |
| `content`                                                 | Text, photos and credits across stops                  |
| `seo`, `a11y`                                             | Metadata and sitemap, accessibility                    |
| `deps`, `release`                                         | Used by Renovate and release-please                    |

To add a scope, edit `.commitlintrc.json` and this table in the same commit.

## Subject

- Start with a verb in lower case, without a full stop. The whole line has at most 100 characters.
- Name the change itself. Avoid "phase 1", "update code" or "fix review findings".
- One commit, one change. Explain the reason in the body when it is not obvious.

```
feat(village): show the flower racks above the flood water
fix(journey): stop the bicycle when motion is reduced
ci: check commit messages on pull requests
```
