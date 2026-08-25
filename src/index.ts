/**
 * Solopreneur skills for DeepSeek Harness, adapted from
 * {@link https://github.com/ReScienceLab/opc-skills ReScienceLab/opc-skills}.
 *
 * Each skill bundles its full upstream folder (SKILL.md + scripts/ + references/ +
 * examples/) so the relative paths referenced inside SKILL.md resolve.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Context } from '@deepseek-ai/cordis'
import '@deepseek-ai/dsh-skill'

export const name = 'opc-skills'
export const inject = ['skills']

const PACKAGE_ROOT = fileURLToPath(new URL('../', import.meta.url))

interface BundledSkill {
  /** Registered skill name (DSH-prefixed). */
  name: string
  description: string
  /** Path to the skill folder, relative to the plugin root. */
  dir: string
}

const BUNDLED_SKILLS: BundledSkill[] = [
  {
    name: 'dsh-opc-skills-seo-geo',
    description:
      'SEO & GEO (Generative Engine Optimization) for websites: keyword research, schema markup, and visibility in AI search engines.',
    dir: 'skills/dsh-opc-skills-seo-geo',
  },
  {
    name: 'dsh-opc-skills-logo-creator',
    description:
      'Create logos with AI image generation, iterate on style/ratio, crop, remove background, and export as SVG.',
    dir: 'skills/dsh-opc-skills-logo-creator',
  },
  {
    name: 'dsh-opc-skills-banner-creator',
    description:
      'Create banners with AI image generation: format/style, variations, iterate, and crop to target ratio.',
    dir: 'skills/dsh-opc-skills-banner-creator',
  },
  {
    name: 'dsh-opc-skills-domain-hunter',
    description:
      'Search domains, compare registrar prices, find promo codes, and get purchase recommendations.',
    dir: 'skills/dsh-opc-skills-domain-hunter',
  },
  {
    name: 'dsh-opc-skills-nanobanana',
    description:
      'Generate and edit images with Gemini 3 Pro Image (Nano Banana Pro): text-to-image, editing, ratios, and 2K/4K output.',
    dir: 'skills/dsh-opc-skills-nanobanana',
  },
  {
    name: 'dsh-opc-skills-producthunt',
    description:
      'Search and retrieve Product Hunt content: posts, topics, users, and collections via the GraphQL API.',
    dir: 'skills/dsh-opc-skills-producthunt',
  },
  {
    name: 'dsh-opc-skills-reddit',
    description:
      'Search and retrieve Reddit content: posts, comments, subreddit info, and user profiles via the public JSON API.',
    dir: 'skills/dsh-opc-skills-reddit',
  },
  {
    name: 'dsh-opc-skills-requesthunt',
    description:
      'Generate user-demand research reports: scrape and analyze feature requests, complaints, and questions from Reddit, X, GitHub, YouTube, LinkedIn, and Amazon.',
    dir: 'skills/dsh-opc-skills-requesthunt',
  },
  {
    name: 'dsh-opc-skills-twitter',
    description:
      'Search and retrieve Twitter/X content: user info, tweets, replies, followers, communities, spaces, and trends.',
    dir: 'skills/dsh-opc-skills-twitter',
  },
]

export function apply(ctx: Context): void {
  for (const skill of BUNDLED_SKILLS) {
    const dir = new URL(`../${skill.dir}/`, import.meta.url)
    ctx.skills.register({
      name: skill.name,
      description: skill.description,
      content: readFileSync(new URL(`${skill.dir}/SKILL.md`, import.meta.url), 'utf8'),
      source: 'bundled',
      // Resolve the skill's own scripts/references relative to its folder.
      resourceBase: { kind: 'directory', path: fileURLToPath(dir) },
      invocation: { modelInvocable: true, userInvocable: true },
    })
  }
}
