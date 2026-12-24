import * as stylex from '@stylexjs/stylex'
import { colors, letterSpacing, lineHeights, space, weights } from '../../styles/tokens.stylex'

// Single blog post layout (PostLayout.astro). Body prose remains the `.prose`
// global component class.
export const postStyles = stylex.create({
  title: {
    color: colors.text,
    fontSize: { default: '2rem', '@media (min-width: 40rem)': '2.6rem' },
    fontWeight: weights.semibold,
    letterSpacing: letterSpacing.tight,
    lineHeight: lineHeights.snug,
    marginBlockEnd: 0,
    marginBlockStart: space['2'],
    textWrap: 'balance',
  },

  meta: {
    alignItems: 'center',
    color: colors.textDim,
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '0.825rem',
    gap: '0.375rem',
    lineHeight: 1.7,
    marginBlockEnd: 0,
    marginBlockStart: space['4'],
  },

  metaItem: {
    alignItems: 'center',
    display: 'inline-flex',
    gap: '0.25rem',
  },

  // The standfirst under the headline. It is the one sentence on the page that
  // answers "what is this", so it is also what `speakable` points at.
  dek: {
    color: colors.textDim,
    fontSize: { default: '1.05rem', '@media (min-width: 40rem)': '1.2rem' },
    lineHeight: lineHeights.relaxed,
    marginBlock: space['3'],
    maxWidth: '46rem',
    textWrap: 'pretty',
  },

  byline: {
    alignItems: 'center',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem 0.625rem',
    marginBlockStart: space['5'],
  },

  bylineAvatar: {
    blockSize: '1.75rem',
    borderRadius: '999px',
    flexShrink: 0,
    inlineSize: '1.75rem',
    objectFit: 'cover',
  },

  bylineText: {
    color: colors.textDim,
    fontSize: '0.825rem',
    lineHeight: 1.6,
  },

  bylineName: {
    color: colors.text,
    fontWeight: weights.medium,
    textDecorationColor: colors.border,
    textDecorationLine: 'none',
    textUnderlineOffset: '3px',
    transitionDuration: '0.15s',
    transitionProperty: 'color',
    ':hover': {
      color: colors.accent,
      textDecorationLine: 'underline',
    },
  },

  toc: {
    borderBlockStartColor: colors.border,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: 1,
    marginBlockStart: space['8'],
    paddingBlockStart: space['5'],
  },

  tocTitle: {
    color: colors.textFaint,
    fontSize: '0.7rem',
    fontWeight: weights.semibold,
    letterSpacing: '0.1em',
    lineHeight: 1.5,
    marginBlock: '0 0.625rem',
    textTransform: 'uppercase',
  },

  tocList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
    listStyleType: 'none',
    marginBlock: 0,
    maxWidth: '46rem',
    paddingInlineStart: 0,
  },

  tocListSub: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    listStyleType: 'none',
    marginBlockStart: '0.25rem',
    paddingInlineStart: '0.875rem',
  },

  tocItem: {
    minWidth: 0,
  },

  tocLink: {
    color: colors.textMuted,
    display: 'block',
    fontSize: '0.9rem',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
    paddingBlock: '0.125rem',
    textDecorationLine: 'none',
    transitionDuration: '0.15s',
    transitionProperty: 'color',
    ':hover': {
      color: colors.accent,
      textDecorationLine: 'underline',
      textUnderlineOffset: '3px',
    },
  },

  tocLinkSub: {
    color: colors.textDim,
    fontSize: '0.85rem',
  },

  prose: {
    marginBlockStart: space['10'],
    maxWidth: '46rem',
  },

  tags: {
    borderBlockStartColor: colors.border,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: 1,
    marginBlockStart: { default: space['12'], '@media (min-width: 40rem)': space['16'] },
    paddingBlockStart: space['6'],
  },

  tagList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem 0.375rem',
    listStyleType: 'none',
    marginBlock: 0,
    paddingInlineStart: 0,
  },

  authorCard: {
    alignItems: 'flex-start',
    backgroundColor: colors.wash,
    borderColor: colors.border,
    borderRadius: '0.75rem',
    borderStyle: 'solid',
    borderWidth: 1,
    display: 'flex',
    flexDirection: { default: 'column', '@media (min-width: 34rem)': 'row' },
    gap: '1rem',
    marginBlockStart: space['8'],
    maxWidth: '46rem',
    padding: space['6'],
  },

  authorCardAvatar: {
    blockSize: '3.25rem',
    borderRadius: '999px',
    flexShrink: 0,
    inlineSize: '3.25rem',
    objectFit: 'cover',
  },

  authorCardBody: {
    minWidth: 0,
  },

  authorCardKicker: {
    color: colors.textFaint,
    fontSize: '0.7rem',
    fontWeight: weights.semibold,
    letterSpacing: '0.1em',
    marginBlock: '0 0.25rem',
    textTransform: 'uppercase',
  },

  authorCardName: {
    color: colors.text,
    fontSize: '1rem',
    fontWeight: weights.semibold,
    lineHeight: lineHeights.snug,
    marginBlock: 0,
  },

  authorCardBio: {
    color: colors.textDim,
    fontSize: '0.875rem',
    lineHeight: 1.6,
    marginBlock: '0.375rem 0',
  },

  authorCardLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '0.8125rem',
    gap: '0.25rem 1rem',
    marginBlockStart: '0.5rem',
  },

  authorCardLink: {
    color: colors.accent,
    overflowWrap: 'anywhere',
    textDecorationLine: 'none',
    ':hover': {
      textDecorationLine: 'underline',
    },
  },

  related: {
    borderBlockStartColor: colors.border,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: 1,
    marginBlockStart: space['6'],
    paddingBlockStart: space['6'],
  },

  relatedHeading: {
    color: colors.textFaint,
    fontSize: '0.7rem',
    fontWeight: weights.semibold,
    letterSpacing: '0.1em',
    marginBlock: '0 0.25rem',
    textTransform: 'uppercase',
  },

  relatedList: {
    listStyleType: 'none',
    marginBlock: 0,
    paddingInlineStart: 0,
  },

  pager: {
    borderBlockStartColor: colors.border,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: 1,
    display: 'grid',
    gap: '0.75rem',
    gridTemplateColumns: { default: '1fr', '@media (min-width: 40rem)': '1fr 1fr' },
    marginBlockStart: space['6'],
    paddingBlockStart: space['6'],
  },

  pagerLink: {
    borderRadius: '0.5rem',
    color: colors.text,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingBlock: '0.75rem',
    paddingInline: '0.875rem',
    textDecorationLine: 'none',
    transitionDuration: '0.15s',
    transitionProperty: 'background-color',
    ':hover': {
      backgroundColor: colors.wash,
    },
  },

  pagerLinkNewer: {
    alignItems: 'flex-end',
    textAlign: 'right',
  },

  pagerLabel: {
    color: colors.textFaint,
    fontSize: '0.7rem',
    fontWeight: weights.semibold,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },

  pagerTitle: {
    color: colors.text,
    fontSize: '1rem',
    fontWeight: weights.medium,
    lineHeight: 1.4,
    textWrap: 'balance',
  },
})