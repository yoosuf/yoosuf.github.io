---
name: og-images
description: Design and generate Open Graph and Twitter summary_large_image cards for yoosuf.me blog posts. Use when creating a new post, adding or updating a post heroImage/social image, or when asked for an OG image, Twitter card, or share preview design.
---

# og-images — social cards for yoosuf.me

Every recent post should get its own 1200×630 card instead of falling back to the
site-wide `social-card.jpg`. One visual system, deterministic text, the real site
logo, a bold topic-specific SVG illustration, and a clear "Read on yoosuf.me"
call-to-action so a share preview earns the click. No generated gibberish, no
stock photos, no AI-looking gradients-and-orb art.

The cards are rendered from HTML + inline SVG through headless Chrome via
`scripts/generate-og-image.mjs`, using entries in `scripts/og-images.json`.

## The design (why it looks like this)

- **Canvas:** 1200×630 (1.91:1), the exact ratio `BaseLayout.astro` advertises in
  `og:image:width`, `og:image:height`, and `twitter:card=summary_large_image`.
- **Palette:** dark values from `src/styles/tokens.stylex.ts` — `#0e0e0e` canvas,
  `#171717` panels, `#2b2b2b` borders, `#f5f6f8` headline, `#a8a8a8` subtitle,
  `#2563eb` / `#8bb0ff` accent. No `light-dark()`; social crawlers don't resolve
  the reader's colour scheme, so cards are always dark.
- **Composition:** 7px vertical accent bar, faint 48px technical grid, two soft
  blue radial washes, logo badge + kicker pill on the top row, large headline
  with an accent-coloured `highlight` phrase, one-line subtitle, and a footer
  rule with the logo, author identity (`Yoosuf Mohamed`, `Systems Architect`,
  full `https://yoosuf.me` URI), and a blue "Read on yoosuf.me →" CTA pill
  (arrow drawn as inline SVG).
- **Logo:** `public/assets/images/icon-512.png` is embedded as a base64 data URI
  in three places — 46px top-left badge, 38px footer avatar, and a 54px stamped
  badge with a blue ring on the illustration panel. No external image requests.
- **Illustration panel:** framed 350×440 dark SVG panel on the right with a
  terminal-style title bar, an oversized faint SVG `watermark` glyph behind the
  topic diagram, and the stamped logo. This is what makes the card catchy in a
  crowded timeline while staying recognisably one publication.
- **Safe area:** all text stays inside `x: 64..784, y: 56..578`; the motif sits
  at `x: 810..1160`. That protects the edges when a platform crops or scales the
  card, and keeps the footer clear of the subtitle.
- **Type scale by title length:** 76px (≤24 chars), 66px (≤34), 56px (≤44),
  50px otherwise. Headline max-width 700px, `line-height: 1.07`,
  `letter-spacing: -0.038em`.

## Workflow for a new post

1. Add an entry to `scripts/og-images.json`:

   ```json
   {
     "slug": "your-post-slug",
     "kicker": "Engineering · AI & Tech",
     "title": "Exact post title",
     "highlight": "Two or three words from the title",
     "subtitle": "Short, specific hook — not the full meta description.",
     "motif": "worktree",
     "output": "public/assets/images/og/your-post-slug.png",
     "alt": "Accurate description of the card for screen readers and social alt text."
   }
   ```

   Keep the subtitle to one line (roughly 55–70 characters) so the card reads at
   thumbnail size. `title` should match the post's front matter `title`.
   `highlight` is optional — when it matches a substring of `title`, those words
   render in `#8bb0ff` for a focal point; otherwise the title is left untouched.
2. Render it:

   ```bash
   node scripts/generate-og-image.mjs --slug your-post-slug
   ```

   Omit `--slug` to render every entry in the manifest.
3. Verify layout with the built-in probe (checks clipping, motif overlap,
   subtitle/footer collision, and that all embedded logo `<img>` tags loaded):

   ```bash
   node scripts/generate-og-image.mjs --slug your-post-slug --probe
   ```

   Expect `overlapsMotif: false`, `clipped: false`, `subtitleHitsFoot: false`,
   `logoBroken: false`. Check dimensions when adding a new design:
   `sips -g pixelWidth -g pixelHeight <file>`.
4. Wire it into the post front matter next to `description`:

   ```yaml
   heroImage: "/assets/images/og/your-post-slug.png"
   heroAlt: "Same text as the manifest alt"
   ```

5. Run `npx tsc --noEmit` and `npm run build`, then confirm the built HTML at
   `dist/blog/<slug>/index.html` has the post-specific `og:image`,
   `og:image:alt`, `twitter:image`, `twitter:image:alt`, and `BlogPosting.image`.

## Motifs

`motifSvg(name)` in `scripts/generate-og-image.mjs` currently provides:

- `worktree` — one `.git` origin fanning out to `main`, a feature branch, and an
  agent branch (linked worktrees).
- `compile` — descending CPU bars for interpreted → native rewrites.
- `graph` — a central "judgment" node surrounded by code/spec/boundary/risk.
- `diff` — a verification checklist replacing line-by-line review.

To add one, extend `motifSvg` (and add a matching glyph to `watermark`) with a new
`if (name === '...')` returning a 330×400 viewBox SVG using the same dark panel,
terminal-style title bar, and `#8bb0ff` accent vocabulary. Keep labels in
`SF Mono, Menlo, monospace` at 10–13px.

## Caveats

- Escape dynamic text with `escapeHtml()` (and `titleHtml()` for the highlight
  span) — post titles contain `?`, `&`, quotes.
- Keep the CTA and logo embedded as data URIs / inline SVG so social crawlers
  render the card without external asset fetches.
- Don't use `tools.generate_image` for these cards: rendered text stays crisp and
  exact, and cards stay visually consistent across posts.
- `BaseLayout.astro` already handles all OG and Twitter meta tags plus
  `image/png` detection; no layout changes are needed for a per-post image.
- Posts without `heroImage` keep using `SITE.socialImage`
  (`/assets/images/social-card.jpg`), which is fine for older archival posts.
