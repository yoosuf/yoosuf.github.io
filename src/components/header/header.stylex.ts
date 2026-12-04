import * as stylex from '@stylexjs/stylex'
import { colors, letterSpacing, radii, space, typeScale, weights } from '../../styles/tokens.stylex'

// Site header chrome: bar + brand + desktop nav + hamburger + full-page
// mobile menu dialog. Breakpoint parity with the old `md:hidden`/`md:block`
// (min-width: 48rem). Pure tokens — no brand values.
export const headerStyles = stylex.create({
  bar: {
    backgroundColor: colors.bg,
    borderBottomColor: colors.border,
    borderBottomStyle: 'solid',
    borderBottomWidth: 1,
    position: 'sticky',
    top: 0,
    zIndex: 30,
    /* --site-header-h (BaseLayout) is what the product subnav sticks at, so
       the bar must resolve to exactly that height or a sub-pixel seam of page
       content shows through between them. The bar's natural height is
       font-metric derived (~63.6px on desktop vs the 64px token), hence
       minHeight rather than height: it pins the seam closed without ever
       clipping the bar if its content ever grows. */
    minHeight: 'var(--site-header-h, auto)',
  },

  container: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    marginInlineEnd: 'auto',
    marginInlineStart: 'auto',
    maxWidth: '68rem',
    paddingBlock: space['4'],
    paddingInlineEnd: { default: '1.25rem', '@media (min-width: 40rem)': space['8'] },
    paddingInlineStart: { default: '1.25rem', '@media (min-width: 40rem)': space['8'] },
    width: '100%',
  },

  brand: {
    color: colors.text,
    fontSize: '1.125rem',
    fontWeight: weights.semibold,
    letterSpacing: letterSpacing.tight,
    textDecorationLine: 'none',
  },

  desktopNav: {
    display: 'none',
    '@media (min-width: 48rem)': {
      display: 'block',
    },
  },

  desktopList: {
    alignItems: 'center',
    display: 'flex',
    gap: space['5'],
    listStyleType: 'none',
    marginBlock: 0,
    paddingInlineStart: 0,
  },

  desktopLink: {
    color: colors.textMuted,
    fontSize: '0.9rem',
    textDecorationLine: 'none',
    transitionDuration: '0.15s',
    transitionProperty: 'color',
    ':hover': {
      color: colors.text,
    },
  },

  desktopLinkActive: {
    color: colors.text,
    textDecorationColor: colors.border,
    textDecorationLine: 'underline',
    textDecorationThickness: 1,
    textUnderlineOffset: 4,
  },

  desktopCta: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radii.lg,
    color: colors.onAccent,
    display: 'inline-flex',
    fontSize: '0.875rem',
    fontWeight: weights.semibold,
    paddingBlock: '0.5rem',
    paddingInline: '1rem',
    textDecorationLine: 'none',
    transitionDuration: '0.15s',
    transitionProperty: 'background-color',
    ':hover': {
      backgroundColor: colors.accentStrong,
    },
  },

  iconBtn: {
    alignItems: 'center',
    borderRadius: radii.md,
    color: colors.text,
    display: 'flex',
    height: '2.75rem',
    justifyContent: 'center',
    width: '2.75rem',
    transitionDuration: '0.15s',
    transitionProperty: 'background-color,color',
    ':hover': {
      backgroundColor: colors.wash,
    },
  },

  onlyMobile: {
    '@media (min-width: 48rem)': {
      display: 'none',
    },
  },

  menuOverlay: {
    backgroundColor: colors.bg,
    display: 'flex',
    flexDirection: 'column',
    inset: 0,
    overflowY: 'auto',
    position: 'fixed',
    zIndex: 50,
    '@media (min-width: 48rem)': {
      display: 'none',
    },
  },

  menuTitle: {
    color: colors.text,
    fontSize: '1.125rem',
    fontWeight: weights.semibold,
    letterSpacing: letterSpacing.tight,
  },

  menuNav: {
    alignItems: 'center',
    display: 'flex',
    flexGrow: 1,
    justifyContent: 'center',
  },

  menuList: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: space['5'],
    listStyleType: 'none',
    marginBlock: 0,
    paddingInlineStart: 0,
  },

  menuLink: {
    alignItems: 'center',
    color: colors.text,
    display: 'inline-flex',
    fontSize: typeScale.xl,
    minHeight: '2.75rem',
    paddingBlock: '0.75rem',
    paddingInline: space['4'],
    textDecorationLine: 'none',
    ':hover': {
      color: colors.accent,
    },
  },

  menuLinkItem: {
  },

  menuLinkActive: {
    color: colors.accent,
  },

  menuCtaItem: {
    marginBlockStart: space['4'],
  },

  menuCta: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radii.lg,
    color: colors.onAccent,
    display: 'inline-flex',
    fontSize: '1rem',
    fontWeight: weights.semibold,
    justifyContent: 'center',
    minHeight: '3rem',
    paddingBlock: '0.75rem',
    paddingInline: '1.5rem',
    textDecorationLine: 'none',
    transitionDuration: '0.15s',
    transitionProperty: 'background-color',
    ':hover': {
      backgroundColor: colors.accentStrong,
    },
  },

  overlayCaption: {
    color: colors.textDim,
    fontSize: '0.8rem',
    paddingBlockEnd: space['6'],
  },
})
