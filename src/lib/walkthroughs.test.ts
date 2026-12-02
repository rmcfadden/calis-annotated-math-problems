import { describe, expect, it } from 'vitest'
import {
  getWalkthrough,
  getWalkthroughPart,
  isWalkthroughKind,
  walkthroughGroups,
  walkthroughMethods,
  walkthroughPartPath,
} from './walkthroughs.ts'

describe('walkthroughs', () => {
  it('lists hint, notes, and steps for the series problem', () => {
    const problems = getWalkthrough('convergent-or-divergent-series')
    expect(problems?.map((problem) => problem.number)).toEqual([1, 2])
    expect(problems?.[0].parts).toHaveLength(12)
    expect(problems?.[1].parts).toHaveLength(8)
    expect(getWalkthroughPart('convergent-or-divergent-series', 'hint', 'ratio-test')?.label).toBe(
      'Hint 1',
    )
    expect(
      getWalkthroughPart('convergent-or-divergent-series', 'hint', 'factorial-recurrence')?.rule,
    ).toBe('Factorial recurrence')
    expect(getWalkthroughPart('convergent-or-divergent-series', 'hint', 'grouping-method')?.rule).toBe(
      'Grouping method',
    )
    expect(getWalkthroughPart('convergent-or-divergent-series', 'step', 'improper-integral')?.body).toContain(
      'DIVERGES',
    )
    expect(getWalkthroughPart('convergent-or-divergent-series', 'step', 'powers-of-2')?.label).toBe(
      'Step 1',
    )
    expect(getWalkthroughPart('convergent-or-divergent-series', 'step', 'partial-sums')?.body).toContain(
      'DIVERGES',
    )
    expect(walkthroughGroups(problems?.[0].parts ?? []).map((group) => group.heading)).toEqual([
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

  it('groups steps that share a method', () => {
    expect(walkthroughMethods([])).toEqual([])
    const integral = getWalkthrough('convergent-or-divergent-series')?.[1].parts.filter(
      (part) => part.kind === 'step',
    )
    expect(walkthroughMethods(integral ?? []).map((chunk) => chunk.method)).toEqual([
      'Method 1: Integral Test',
      'Method 2: Group terms into infinitely many blocks, each summing up to at least 1/2.',
    ])
    expect(walkthroughMethods(integral ?? [])[0]?.parts).toHaveLength(2)
    expect(walkthroughMethods(integral ?? [])[1]?.parts).toHaveLength(3)
    expect(
      walkthroughMethods([
        { kind: 'step', slug: '1', label: 'Step 1', rule: 'A', body: '' },
        { kind: 'step', slug: '2', label: 'Step 2', rule: 'B', body: '', method: 'Second' },
      ]).map((chunk) => chunk.method),
    ).toEqual([undefined, 'Second'])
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
