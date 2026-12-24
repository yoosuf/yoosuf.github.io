/**
 * Deterministic 1200x630 Open Graph / Twitter card generator.
 *
 * Renders HTML + inline SVG through headless Chrome so card text is real,
 * selectable typography rather than model-generated pixels. The palette comes
 * from src/styles/tokens.stylex.ts (dark values), the logo badge is embedded
 * from public/assets/images/icon-512.png, and every card shares one grid, safe
 * area, CTA, and wordmark so recent posts look like one publication.
 *
 * Usage:
 *   node scripts/generate-og-image.mjs                 # all entries in og-images.json
 *   node scripts/generate-og-image.mjs --slug <slug>   # one entry
 *   node scripts/generate-og-image.mjs --probe         # layout verification
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const MANIFEST = join(ROOT, 'scripts/og-images.json')
const LOGO_FILE = join(ROOT, 'public/assets/images/icon-512.png')
const WIDTH = 1200
const HEIGHT = 630

if (!existsSync(CHROME) || !existsSync(LOGO_FILE)) {
  console.error('Chrome or the site logo is missing; cannot render OG cards')
  process.exit(1)
}

const LOGO_DATA = `data:image/png;base64,${readFileSync(LOGO_FILE).toString('base64')}`
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function titleHtml(title, highlight) {
  const safe = escapeHtml(title)
  if (!highlight) return safe
  const needle = escapeHtml(highlight)
  const at = safe.indexOf(needle)
  if (at === -1) return safe
  return `${safe.slice(0, at)}<span class="hl">${needle}</span>${safe.slice(at + needle.length)}`
}

/** Oversized faint SVG glyph behind each topic illustration. */
function watermark(name) {
  const glyphs = {
    worktree: '<path d="M40 90 V220 M40 155 H125 M40 220 H125" stroke="currentColor" stroke-width="10" fill="none"/><circle cx="40" cy="90" r="14" fill="currentColor"/><circle cx="40" cy="155" r="14" fill="currentColor"/><circle cx="40" cy="220" r="14" fill="currentColor"/><circle cx="140" cy="155" r="14" fill="currentColor"/><circle cx="140" cy="220" r="14" fill="currentColor"/>',
    compile: '<path d="M30 230 L105 150 L75 150 L135 65 L120 140 L150 140 Z" fill="currentColor"/>',
    graph: '<circle cx="90" cy="150" r="65" stroke="currentColor" stroke-width="9" fill="none"/><circle cx="90" cy="150" r="20" fill="currentColor"/>',
    diff: '<path d="M45 60 H155 M45 120 H155 M45 180 H120 M45 240 H140" stroke="currentColor" stroke-width="11" fill="none"/><circle cx="150" cy="180" r="16" fill="currentColor"/>',
  }
  return `<svg class="watermark" viewBox="0 0 190 290" xmlns="http://www.w3.org/2000/svg">${glyphs[name] ?? glyphs.graph}</svg>`
}

function motifSvg(name) {
  const origin = `
    <circle cx="34" cy="196" r="34" fill="rgba(37,99,235,0.22)" />
    <circle cx="34" cy="196" r="16" fill="none" stroke="rgba(139,176,255,0.55)" stroke-width="1.5" />
    <circle cx="34" cy="196" r="7" fill="#8bb0ff" />
    <text x="34" y="252" text-anchor="middle" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11" letter-spacing="1.6">.git</text>
  `
  const card = (x, y, label, tag, accent = false) => `
    <path d="M 48 196 C ${x - 24} 196, ${x - 38} ${y + 34}, ${x} ${y + 34}"
      fill="none" stroke="${accent ? '#8bb0ff' : 'rgba(139,176,255,0.45)'}" stroke-width="${accent ? 2.75 : 1.85}" />
    <circle cx="${x}" cy="${y + 34}" r="4" fill="#8bb0ff" />
    <rect x="${x + 8}" y="${y}" width="228" height="68" rx="10"
      fill="${accent ? 'rgba(37,99,235,0.16)' : '#171717'}" stroke="${accent ? 'rgba(139,176,255,0.75)' : '#333333'}" stroke-width="${accent ? 1.75 : 1}" />
    <rect x="${x + 24}" y="${y + 17}" width="10" height="10" rx="2.5" fill="${accent ? '#8bb0ff' : '#4569b8'}" />
    <text x="${x + 44}" y="${y + 26}" fill="#f0f1f3" font-family="SF Mono, Menlo, monospace" font-size="12.5" font-weight="600">${escapeHtml(label)}</text>
    <text x="${x + 24}" y="${y + 51}" fill="#8b8b8b" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="0.5">${escapeHtml(tag)}</text>
  `
  const chrome = `<circle cx="18" cy="18" r="4" fill="#3a3a3a"/><circle cx="34" cy="18" r="4" fill="#3a3a3a"/><circle cx="50" cy="18" r="4" fill="#2563eb"/><path d="M 0 36 H 330" stroke="#2b2b2b"/>`

  if (name === 'worktree') {
    return `<svg viewBox="0 0 330 400" width="330" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="glow"><stop offset="0" stop-color="#2563eb" stop-opacity="0.34"/><stop offset="1" stop-color="#2563eb" stop-opacity="0"/></radialGradient></defs>
      ${chrome}
      <text x="72" y="22" fill="#7f7f7f" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="1.2">git worktree list</text>
      <circle cx="95" cy="196" r="130" fill="url(#glow)" />
      ${origin}
      ${card(76, 44, 'main', 'main worktree')}
      ${card(92, 162, 'fix/payment-retry', 'linked worktree')}
      ${card(76, 280, 'agent/issue-1842', 'linked worktree', true)}
    </svg>`
  }

  if (name === 'compile') {
    return `<svg viewBox="0 0 330 400" width="330" height="400" xmlns="http://www.w3.org/2000/svg">
      ${chrome}
      <text x="72" y="22" fill="#7f7f7f" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="1.2">cpu_per_request</text>
      <text x="24" y="78" fill="#8b8b8b" font-family="SF Mono, Menlo, monospace" font-size="11" letter-spacing="1.3">BEFORE / AFTER</text>
      <rect x="24" y="104" width="282" height="44" rx="8" fill="#1f1f1f" stroke="#303030"/>
      <rect x="24" y="104" width="264" height="44" rx="8" fill="rgba(139,176,255,0.14)" stroke="rgba(139,176,255,0.42)"/>
      <text x="40" y="131" fill="#e6e6e6" font-family="SF Mono, Menlo, monospace" font-size="13">interpreted</text>
      <text x="270" y="131" text-anchor="end" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11">100%</text>
      <rect x="24" y="174" width="282" height="44" rx="8" fill="#1f1f1f" stroke="#303030"/>
      <rect x="24" y="174" width="184" height="44" rx="8" fill="rgba(139,176,255,0.14)" stroke="rgba(139,176,255,0.42)"/>
      <text x="40" y="201" fill="#e6e6e6" font-family="SF Mono, Menlo, monospace" font-size="13">port 01</text>
      <text x="270" y="201" text-anchor="end" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11">70%</text>
      <rect x="24" y="244" width="282" height="44" rx="8" fill="#1f1f1f" stroke="#303030"/>
      <rect x="24" y="244" width="76" height="44" rx="8" fill="#2563eb"/>
      <text x="40" y="271" fill="#ffffff" font-family="SF Mono, Menlo, monospace" font-size="13" font-weight="600">native</text>
      <text x="270" y="271" text-anchor="end" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11">30%</text>
      <rect x="24" y="316" width="282" height="46" rx="8" fill="rgba(37,99,235,0.16)" stroke="rgba(139,176,255,0.45)"/>
      <text x="165" y="345" text-anchor="middle" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="12" letter-spacing="0.8" font-weight="600">~70% LESS CPU</text>
    </svg>`
  }

  if (name === 'graph') {
    const node = (x, y, r, accent, label) => `
      <line x1="165" y1="206" x2="${x}" y2="${y}" stroke="${accent ? '#8bb0ff' : '#3a3a3a'}" stroke-width="${accent ? 2.5 : 1.4}" />
      <circle cx="${x}" cy="${y}" r="${r}" fill="${accent ? '#2563eb' : '#1c1c1c'}" stroke="${accent ? '#8bb0ff' : '#444444'}" stroke-width="1.5" />
      <text x="${x}" y="${y + r + 21}" text-anchor="middle" fill="${accent ? '#e6e6e6' : '#8b8b8b'}" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="0.8">${escapeHtml(label)}</text>
    `
    return `<svg viewBox="0 0 330 400" width="330" height="400" xmlns="http://www.w3.org/2000/svg">
      ${chrome}
      <text x="72" y="22" fill="#7f7f7f" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="1.2">what to hire for</text>
      <circle cx="165" cy="206" r="126" fill="rgba(37,99,235,0.10)" />
      <circle cx="165" cy="206" r="42" fill="none" stroke="rgba(139,176,255,0.4)" stroke-dasharray="4 5" />
      ${node(165, 206, 22, true, 'JUDGMENT')}
      ${node(68, 100, 10, false, 'CODE')}
      ${node(264, 106, 10, false, 'SPEC')}
      ${node(56, 310, 10, false, 'BOUNDARY')}
      ${node(274, 314, 10, false, 'RISK')}
    </svg>`
  }

  // diff
  return `<svg viewBox="0 0 330 400" width="330" height="400" xmlns="http://www.w3.org/2000/svg">
    ${chrome}
    <text x="72" y="22" fill="#7f7f7f" font-family="SF Mono, Menlo, monospace" font-size="10.5" letter-spacing="1.2">verification.diff</text>
    <text x="24" y="76" fill="#8b8b8b" font-family="SF Mono, Menlo, monospace" font-size="11" letter-spacing="1.3">REVIEW LOOP</text>
    <rect x="24" y="98" width="282" height="32" rx="6" fill="#221919" stroke="rgba(220,100,100,0.28)" />
    <text x="40" y="119" fill="#c98b8b" font-family="SF Mono, Menlo, monospace" font-size="11.5">- read every line</text>
    <rect x="24" y="140" width="282" height="32" rx="6" fill="rgba(37,99,235,0.16)" stroke="rgba(139,176,255,0.4)" />
    <text x="40" y="161" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11.5">+ test the failure modes</text>
    <rect x="24" y="182" width="282" height="32" rx="6" fill="rgba(37,99,235,0.16)" stroke="rgba(139,176,255,0.4)" />
    <text x="40" y="203" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11.5">+ verify the boundary</text>
    <rect x="24" y="224" width="282" height="32" rx="6" fill="rgba(37,99,235,0.16)" stroke="rgba(139,176,255,0.4)" />
    <text x="40" y="245" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="11.5">+ own the rollout</text>
    <path d="M 24 286 H 306" stroke="#2b2b2b" />
    <rect x="24" y="306" width="282" height="46" rx="8" fill="rgba(37,99,235,0.16)" stroke="rgba(139,176,255,0.45)" />
    <text x="165" y="335" text-anchor="middle" fill="#8bb0ff" font-family="SF Mono, Menlo, monospace" font-size="12" letter-spacing="0.8" font-weight="600">signal &gt; volume</text>
  </svg>`
}

function titleSize(title) {
  if (title.length <= 24) return 76
  if (title.length <= 34) return 66
  if (title.length <= 44) return 56
  return 50
}

function cardHtml(item, probe = false) {
  const size = titleSize(item.title)
  const probeScript = probe
    ? `<script>
      window.addEventListener('load', () => {
        const r = (sel) => { const b = document.querySelector(sel).getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), right: Math.round(b.right), bottom: Math.round(b.bottom), width: Math.round(b.width), height: Math.round(b.height) }; };
        const boxes = { top: r('.top'), h1: r('h1'), subtitle: r('.subtitle'), foot: r('.foot'), motif: r('.motif'), cta: r('.cta') };
        const textRight = Math.max(boxes.top.right, boxes.h1.right, boxes.subtitle.right, boxes.foot.right);
        const overlapsMotif = textRight > boxes.motif.x - 16;
        const clipped = Object.entries(boxes).some(([, b]) => b.x < 0 || b.y < 0 || b.right > ${WIDTH} || b.bottom > ${HEIGHT});
        const subtitleHitsFoot = boxes.subtitle.bottom >= boxes.foot.y;
        const logoBroken = [...document.querySelectorAll('img')].some((img) => !img.complete || img.naturalWidth === 0);
        const out = document.createElement('pre');
        out.id = 'og-probe';
        out.textContent = JSON.stringify({ slug: ${JSON.stringify(item.slug)}, boxes, overlapsMotif, clipped, subtitleHitsFoot, logoBroken });
        document.body.appendChild(out);
      });
    </script>`
    : ''
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    background: #0e0e0e;
    color: #e6e6e6;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    position: relative;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.036) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.036) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: linear-gradient(115deg, rgba(0,0,0,0.7), rgba(0,0,0,0.05) 70%);
  }
  .glow {
    position: absolute; right: -130px; top: -170px; width: 760px; height: 760px;
    background: radial-gradient(circle, rgba(37,99,235,0.30) 0%, rgba(37,99,235,0.08) 42%, transparent 70%);
  }
  .glow2 {
    position: absolute; left: -100px; bottom: -230px; width: 560px; height: 560px;
    background: radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 68%);
  }
  .accent-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 7px; background: linear-gradient(#8bb0ff, #2563eb 55%, transparent); }
  .content { position: absolute; left: 64px; top: 56px; width: 720px; bottom: 52px; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; gap: 16px; align-self: flex-start; }
  .logo-top {
    width: 46px; height: 46px; border-radius: 12px; display: block;
    box-shadow: 0 0 0 1.5px rgba(139,176,255,0.65), 0 8px 26px rgba(37,99,235,0.35);
  }
  .kicker {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 10px 16px; border: 1px solid rgba(139,176,255,0.35); border-radius: 999px;
    background: rgba(37,99,235,0.11);
    color: #8bb0ff; font-size: 12.5px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
  }
  .kicker i { width: 7px; height: 7px; border-radius: 50%; background: #8bb0ff; display: block; }
  h1 {
    margin: 30px 0 0; max-width: 700px;
    font-size: ${size}px; line-height: 1.07; letter-spacing: -0.038em; font-weight: 700;
    color: #f5f6f8;
  }
  .hl { color: #8bb0ff; }
  .subtitle {
    margin: 22px 0 0; max-width: 640px;
    font-size: 22px; line-height: 1.45; font-weight: 400; color: #b0b0b0;
  }
  .foot {
    margin-top: auto; padding-top: 20px; border-top: 1px solid #2e2e2e;
    display: flex; align-items: center; justify-content: space-between;
    font-family: SF Mono, Menlo, Consolas, monospace; font-size: 13px; color: #979797;
  }
  .brand { display: flex; align-items: center; gap: 12px; }
  .logo-foot {
    width: 38px; height: 38px; border-radius: 10px; display: block;
    box-shadow: 0 0 0 1px rgba(139,176,255,0.4);
  }
  .brand strong { display: block; color: #f0f1f3; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
  .brand small { display: block; color: #8b8b8b; font-size: 11.5px; margin-top: 2px; }
  .cta {
    display: inline-flex; align-items: center; gap: 9px;
    padding: 10px 16px; border-radius: 999px;
    background: #2563eb; color: #ffffff; font-weight: 600; font-size: 12.5px; letter-spacing: 0.02em;
    box-shadow: 0 6px 22px rgba(37,99,235,0.4);
  }
  .cta svg { width: 15px; height: 15px; }
  .motif {
    position: absolute; right: 40px; top: 78px; width: 350px; height: 440px;
    background: rgba(20,20,20,0.82); border: 1px solid #303030; border-radius: 18px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04);
    display: flex; align-items: center; justify-content: center; overflow: hidden;
  }
  .watermark { position: absolute; right: -18px; bottom: 12px; width: 190px; height: 290px; color: rgba(139,176,255,0.055); }
  .motif-art { position: relative; z-index: 1; margin-top: -14px; }
  .logo-stamp {
    position: absolute; right: 16px; bottom: 16px; width: 54px; height: 54px; border-radius: 14px; z-index: 2;
    box-shadow: 0 0 0 2px #2563eb, 0 10px 26px rgba(37,99,235,0.5);
  }
</style></head><body>
  <div class="grid"></div>
  <div class="glow"></div>
  <div class="glow2"></div>
  <div class="accent-bar"></div>
  <div class="content">
    <div class="top">
      <img class="logo-top" src="${LOGO_DATA}" alt="" />
      <div class="kicker"><i></i>${escapeHtml(item.kicker)}</div>
    </div>
    <h1>${titleHtml(item.title, item.highlight)}</h1>
    <p class="subtitle">${escapeHtml(item.subtitle)}</p>
    <div class="foot">
      <span class="brand">
        <img class="logo-foot" src="${LOGO_DATA}" alt="" />
        <span><strong>Yoosuf Mohamed</strong><small>Systems Architect · https://yoosuf.me</small></span>
      </span>
      <span class="cta">Read on yoosuf.me <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 10H15M15 10L10.5 5.5M15 10L10.5 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </div>
  </div>
  <div class="motif">
    ${watermark(item.motif)}
    <div class="motif-art">${motifSvg(item.motif)}</div>
    <img class="logo-stamp" src="${LOGO_DATA}" alt="" />
  </div>
  ${probeScript}
</body></html>`
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))
const onlySlug = process.argv.includes('--slug') ? process.argv[process.argv.indexOf('--slug') + 1] : null
const probe = process.argv.includes('--probe')
const items = onlySlug ? manifest.filter((item) => item.slug === onlySlug) : manifest

if (items.length === 0) {
  console.error(`No OG image entry for slug: ${onlySlug}`)
  process.exit(1)
}

const baseFlags = ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1']
const tmp = mkdtempSync(join(tmpdir(), 'yoosuf-og-'))
try {
  for (const item of items) {
    const htmlPath = join(tmp, `${item.slug}.html`)
    writeFileSync(htmlPath, cardHtml(item, probe), 'utf8')
    if (probe) {
      const dom = execFileSync(CHROME, [...baseFlags, '--dump-dom', `file://${htmlPath}`], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      })
      const match = dom.match(/<pre id="og-probe">([\s\S]*?)<\/pre>/)
      if (!match) {
        console.error(`Probe failed for ${item.slug}`)
        process.exitCode = 1
        continue
      }
      const report = JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
      console.log(JSON.stringify(report))
      if (report.overlapsMotif || report.clipped || report.subtitleHitsFoot || report.logoBroken) process.exitCode = 1
      continue
    }
    const out = join(ROOT, item.output)
    mkdirSync(dirname(out), { recursive: true })
    execFileSync(
      CHROME,
      [...baseFlags, `--window-size=${WIDTH},${HEIGHT}`, `--screenshot=${out}`, `file://${htmlPath}`],
      { stdio: 'ignore' },
    )
    console.log(`Rendered ${item.output}`)
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
