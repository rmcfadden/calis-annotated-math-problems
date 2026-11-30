import { describe, expect, it } from 'vitest'
import {
  getWalkthrough,
  getWalkthroughPart,
  isWalkthroughKind,
  walkthroughGroups,
  walkthroughPartPath,
} from './walkthroughs.ts'

describe('walkthroughs', () => {
  it('lists hint, notes, and steps for the series problem', () => {
    const parts = getWalkthrough('convergent-or-divergent-series')
    expect(parts).toHaveLength(12)
    expect(getWalkthroughPart('convergent-or-divergent-series', 'hint', 'ratio-test')?.label).toBe(
      'Hint 1',
    )
    expect(
      getWalkthroughPart('convergent-or-divergent-series', 'hint', 'factorial-recurrence')?.rule,
    ).toBe('Factorial recurrence')
    expect(walkthroughGroups(parts ?? []).map((group) => group.heading)).toEqual([
      'Hint',
      'Notes',
      'Steps',
    ])
    expect(getWalkthrough('missing')).toBeUndefined()
  })

  it('finds a named rule page', () => {
    const part = getWalkthroughPart('convergent-or-divergent-series', 'step', '2')
    expect(part?.rule).toBe('Reciprocal')
    expect(walkthroughPartPath('convergent-or-divergent-series', part!)).toBe(
      '/problem/convergent-or-divergent-series/step/2',
    )
    expect(getWalkthroughPart('convergent-or-divergent-series', 'step', '99')).toBeUndefined()
    expect(getWalkthroughPart('convergent-or-divergent-series', 'other', '1')).toBeUndefined()
    expect(getWalkthroughPart('convergent-or-divergent-series', 'hint', undefined)).toBeUndefined()
  })

  it('checks walkthrough kinds', () => {
    expect(isWalkthroughKind('hint')).toBe(true)
    expect(isWalkthroughKind('note')).toBe(true)
    expect(isWalkthroughKind('step')).toBe(true)
    expect(isWalkthroughKind('solution')).toBe(false)
    expect(isWalkthroughKind(undefined)).toBe(false)
  })

  it('omits empty groups', () => {
    expect(
      walkthroughGroups([
        { kind: 'step', slug: '1', label: 'Step 1', rule: 'Ratio Test', body: '' },
      ]).map(
        (group) => group.kind,
      ),
    ).toEqual(['step'])
  })
})
