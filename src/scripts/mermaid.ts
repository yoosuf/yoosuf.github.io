let mermaidPromise: Promise<typeof import('../lib/mermaid/render')> | null = null

function hasMermaidTargets(): boolean {
  return document.querySelector('[data-mermaid-target], pre[data-language="mermaid"]') !== null
}

function loadMermaid() {
  mermaidPromise ??= import('../lib/mermaid/render')
  return mermaidPromise
}

function bootMermaid(): void {
  if (!hasMermaidTargets()) return
  void loadMermaid().then(({ scheduleMermaidRender }) => {
    scheduleMermaidRender()
  })
}

document.addEventListener('astro:page-load', bootMermaid)
bootMermaid()
