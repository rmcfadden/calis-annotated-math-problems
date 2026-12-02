export const WALKTHROUGH_KINDS = ['hint', 'note', 'step'] as const

export type WalkthroughKind = (typeof WALKTHROUGH_KINDS)[number]

export type WalkthroughPart = {
  kind: WalkthroughKind
  slug: string
  label: string
  rule: string
  body: string
  method?: string
}

export type WalkthroughProblem = {
  number: number
  parts: WalkthroughPart[]
}

const WALKTHROUGHS: Record<string, WalkthroughProblem[]> = {
  'convergent-or-divergent-series': [
    {
      number: 1,
      parts: [
    {
      kind: 'hint',
      slug: 'ratio-test',
      label: 'Hint 1',
      rule: 'Ratio Test',
      body: `$$
L = \\lim_{n\\to\\infty} \\left| \\frac{a_{n+1}}{a_n} \\right|
$$`,
    },
    {
      kind: 'hint',
      slug: 'factorial-recurrence',
      label: 'Hint 2',
      rule: 'Factorial recurrence',
      body: `$$
(n+1)! = (n+1)\\, n!
$$`,
    },
    {
      kind: 'note',
      slug: 'factorial-versus-exponential-growth',
      label: 'Note 1',
      rule: 'Factorial versus exponential growth',
      body: `means $n!$ eventually grows much faster than the exponential $10^n$, so

$$
\\lim_{n\\to\\infty}\\frac{10^n}{n!} = 0
$$`,
    },
    {
      kind: 'note',
      slug: 'factorial-recurrence',
      label: 'Note 2',
      rule: 'Factorial recurrence',
      body: `$$
(n+1)! = (n+1)\\, n!
$$`,
    },
    {
      kind: 'step',
      slug: '1',
      label: 'Step 1',
      rule: 'Ratio Test',
      body: `. Substitute $a_n = 10^n / n!$.

$$
L = \\lim_{n\\to\\infty} \\left| \\frac{\\dfrac{10^{n+1}}{(n+1)!}}{\\dfrac{10^n}{n!}} \\right|
$$`,
    },
    {
      kind: 'step',
      slug: '2',
      label: 'Step 2',
      rule: 'Reciprocal',
      body: `of the denominator. Multiply the numerator and the denominator by it.

$$
\\frac{10^{n+1}}{(n+1)!} \\cdot \\frac{n!}{10^n}
$$`,
    },
    {
      kind: 'step',
      slug: '3',
      label: 'Step 3',
      rule: 'Complex fraction',
      body: `: the denominator is now $1$.

$$
\\frac{10^{n+1}}{(n+1)!} \\cdot \\frac{n!}{10^n}
$$`,
    },
    {
      kind: 'step',
      slug: '4',
      label: 'Step 4',
      rule: 'Factorial recurrence',
      body: `. Expand using $(n+1)! = (n+1)\\, n!$.

$$
\\frac{10^{n+1}}{(n+1)\\, n!} \\cdot \\frac{n!}{10^n}
$$`,
    },
    {
      kind: 'step',
      slug: '5',
      label: 'Step 5',
      rule: 'Product rule of exponents',
      body: `. Expand $10^{n+1}$ with $a^{m+n} = a^m a^n$, $m = n$ and extra exponent $1$.

$$
\\frac{10\\cdot 10^n}{(n+1)\\, n!} \\cdot \\frac{n!}{10^n}
$$`,
    },
    {
      kind: 'step',
      slug: '6',
      label: 'Step 6',
      rule: 'Cross-Cancel',
      body: `the common factors $n!$ and $10^n$.

$$
\\frac{10\\cdot \\cancel{10^n}}{(n+1)\\, \\cancel{n!}} \\cdot \\frac{\\cancel{n!}}{\\cancel{10^n}} = \\frac{10}{n+1}
$$`,
    },
    {
      kind: 'step',
      slug: '7',
      label: 'Step 7',
      rule: 'Limit at infinity',
      body: `. Evaluate

$$
\\lim_{n\\to\\infty} \\frac{10}{n+1} = 0
$$`,
    },
    {
      kind: 'step',
      slug: '8',
      label: 'Step 8',
      rule: 'Absolute convergence',
      body: `: $L < 1$, so the series **CONVERGES ABSOLUTELY.**`,
    },
      ],
    },
    {
      number: 2,
      parts: [
        {
          kind: 'hint',
          slug: 'integral-test',
          label: 'Hint 1',
          rule: 'Integral test',
          body: 'for $f(x) = \\dfrac{1}{x}$, $x \\ge 1$.',
        },
        {
          kind: 'hint',
          slug: 'grouping-method',
          label: 'Hint 2',
          rule: 'Grouping method',
          body: '',
        },
        {
          kind: 'hint',
          slug: 'p-series-test',
          label: 'Hint 3',
          rule: 'p-series test',
          body: '',
        },
        {
          kind: 'step',
          slug: 'integral-test',
          label: 'Step 1',
          rule: 'Integral test',
          method: 'Method 1: Integral Test',
          body: `. Confirm $f(x) = \\dfrac{1}{x}$, $x \\ge 1$ meets the conditions.

Continuous: no breaks on $[1, \\infty)$.

Positive: $\\dfrac{1}{x} > 0$ for all $x \\ge 1$.

Decreasing: $\\dfrac{1}{x}$ decreases as $x$ increases.`,
        },
        {
          kind: 'step',
          slug: 'improper-integral',
          label: 'Step 2',
          rule: 'Improper integral',
          method: 'Method 1: Integral Test',
          body: `. Evaluate

$$
\\int_1^{\\infty} \\frac{1}{x}\\,dx = \\ln|x|\\Big|_1^{\\infty} = \\ln(\\infty) - \\ln(1) = \\infty - 0 = \\infty
$$

$$
\\lim_{t \\to \\infty} \\ln(t) = \\infty
$$

so the series $\\sum_{n=1}^{\\infty} \\dfrac{1}{n}$ **DIVERGES.**`,
        },
        {
          kind: 'step',
          slug: 'powers-of-2',
          label: 'Step 1',
          rule: 'Powers of 2',
          method:
            'Method 2: Group terms into infinitely many blocks, each summing up to at least 1/2.',
          body: `. List the first $16$ terms of the series. Skip the first term $1$, then group the remaining terms by powers of $2$, starting at $2^0$: $(1, 2, 4, 8, 16, \\ldots)$.

$$
\\sum_{n=1}^{\\infty} \\frac{1}{n} = 1 + \\left(\\frac{1}{2}\\right) + \\left(\\frac{1}{3} + \\frac{1}{4}\\right) + \\left(\\frac{1}{5} + \\frac{1}{6} + \\frac{1}{7} + \\frac{1}{8}\\right)
$$

$$
+ \\left(\\frac{1}{9} + \\frac{1}{10} + \\frac{1}{11} + \\frac{1}{12} + \\frac{1}{13} + \\frac{1}{14} + \\frac{1}{15} + \\frac{1}{16}\\right) + \\cdots
$$`,
        },
        {
          kind: 'step',
          slug: 'lower-bound',
          label: 'Step 2',
          rule: 'Lower bound',
          method:
            'Method 2: Group terms into infinitely many blocks, each summing up to at least 1/2.',
          body: `. Find the smallest value in each group and replace every element in the set.

$$
1 + \\left(\\frac{1}{2}\\right) + \\left(\\frac{1}{4} + \\frac{1}{4}\\right) + \\left(\\frac{1}{8} + \\frac{1}{8} + \\frac{1}{8} + \\frac{1}{8}\\right)
$$

$$
+ \\left(\\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16} + \\frac{1}{16}\\right) + \\cdots
$$`,
        },
        {
          kind: 'step',
          slug: 'partial-sums',
          label: 'Step 3',
          rule: 'Partial sums',
          method:
            'Method 2: Group terms into infinitely many blocks, each summing up to at least 1/2.',
          body: `. Sum up each group.

$$
1 + \\left(\\frac{1}{2}\\right) + \\left(\\frac{1}{2}\\right) + \\left(\\frac{1}{2}\\right) + \\left(\\frac{1}{2}\\right) + \\cdots
$$

We can always create a new group that sums to at least $\\frac{1}{2}$ as $n \\to \\infty$.

$$
\\sum_{n=1}^{\\infty} \\frac{1}{n} \\ge 1 + \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} + \\cdots
$$

so $\\sum_{n=1}^{\\infty} \\dfrac{1}{n}$ **DIVERGES** because $1 + \\infty \\cdot \\dfrac{1}{2} = \\infty$.`,
        },
      ],
    },
  ],
}

export function isWalkthroughKind(value: string | undefined): value is WalkthroughKind {
  return WALKTHROUGH_KINDS.includes(value as WalkthroughKind)
}

export function getWalkthrough(problemId: string): WalkthroughProblem[] | undefined {
  return WALKTHROUGHS[problemId]
}

export function getWalkthroughPart(
  problemId: string,
  kind: string | undefined,
  slug: string | undefined,
): WalkthroughPart | undefined {
  if (!isWalkthroughKind(kind) || !slug) return undefined
  return getWalkthrough(problemId)
    ?.flatMap((problem) => problem.parts)
    .find((part) => part.kind === kind && part.slug === slug)
}

export function walkthroughMethods(parts: WalkthroughPart[]) {
  const chunks: { method?: string; parts: WalkthroughPart[] }[] = []
  for (const part of parts) {
    const last = chunks[chunks.length - 1]
    if (last && last.method === part.method) last.parts.push(part)
    else chunks.push({ method: part.method, parts: [part] })
  }
  return chunks
}

export function walkthroughPartPath(problemId: string, part: WalkthroughPart): string {
  return `/problem/${problemId}/${part.kind}/${part.slug}`
}

export function walkthroughGroups(parts: WalkthroughPart[]) {
  return WALKTHROUGH_KINDS.map((kind) => ({
    kind,
    heading: kind === 'hint' ? 'Hint' : kind === 'note' ? 'Notes' : 'Steps',
    parts: parts.filter((part) => part.kind === kind),
  })).filter((group) => group.parts.length > 0)
}
