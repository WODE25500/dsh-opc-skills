# dsh-opc-skills

Solopreneur skills for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), **adapted from** [ReScienceLab/opc-skills](https://github.com/ReScienceLab/opc-skills) (Apache-2.0).

This is an independent, community adaptation of the `opc-skills` Agent Skills collection so those skills load in DeepSeek Harness. It is **not** endorsed by ReScienceLab; the upstream project remains the source of the skill content.

## Install

```bash
dsh plugin add dsh-opc-skills
```

## Bundled skills

All nine published `opc-skills` skills are bundled:

| DSH skill | Upstream skill | Description |
|---|---|---|
| `dsh-opc-skills-seo-geo` | `seo-geo` | SEO & GEO: keyword research, schema markup, AI-search visibility |
| `dsh-opc-skills-logo-creator` | `logo-creator` | Create logos with AI, crop, remove background, export SVG |
| `dsh-opc-skills-banner-creator` | `banner-creator` | Create banners with AI, iterate, crop to ratio |
| `dsh-opc-skills-domain-hunter` | `domain-hunter` | Search domains, compare prices, find promo codes |
| `dsh-opc-skills-nanobanana` | `nanobanana` | Generate/edit images with Gemini 3 Pro Image |
| `dsh-opc-skills-producthunt` | `producthunt` | Search Product Hunt posts/topics/users/collections |
| `dsh-opc-skills-reddit` | `reddit` | Search Reddit posts/comments/subreddits/profiles |
| `dsh-opc-skills-requesthunt` | `requesthunt` | Demand-research reports from real user feedback |
| `dsh-opc-skills-twitter` | `twitter` | Search Twitter/X users/tweets/followers/trends |

Each skill bundles its full upstream folder (`SKILL.md` + `scripts/` + `references/` + `examples/`) so the relative paths it references resolve.

## Scope

This bundles all nine published `opc-skills` skills (`skills/archive`, the upstream hooks/config folder, is not a skill and is skipped).

## Development

```bash
pnpm install
pnpm run typecheck
pnpm run build
```

## License & attribution

The skill content is derived from [ReScienceLab/opc-skills](https://github.com/ReScienceLab/opc-skills) under Apache-2.0. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and [LICENSE](./LICENSE).
