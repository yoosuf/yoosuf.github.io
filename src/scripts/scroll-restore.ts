/**
 * Keep navigation scroll behavior predictable with Astro ClientRouter.
 *
 * - Push/replace navigations (link clicks, programmatic nav): scroll to top,
 *   unless the destination includes a hash.
 * - Traverse navigations (back/forward): restore the saved position instantly.
 *
 * Astro handles most of this, but an explicit after-swap guard prevents
 * bottom-of-page link clicks from landing mid-page when transitions/layout
 * timing interfere, and keeps history restoration deterministic.
 */
let lastNavigationType: 'push' | 'replace' | 'traverse' | null = null

document.addEventListener('astro:before-swap', (event) => {
  const e = event as Event & { navigationType?: 'push' | 'replace' | 'traverse' }
  lastNavigationType = e.navigationType ?? null
})

document.addEventListener('astro:after-swap', () => {
  if (location.hash) return

  if (lastNavigationType === 'traverse') {
    const { scrollX, scrollY } = history.state ?? {}
    if (typeof scrollX === 'number' && typeof scrollY === 'number') {
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
    }
    return
  }

  window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
})
