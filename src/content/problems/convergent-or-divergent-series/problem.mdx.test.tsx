import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { mdxComponents } from '../../../components/widgets/mdx-components.ts'
import { ProblemProvider } from '../../../lib/problem-context.ts'
import type { Problem } from '../../../lib/problems.ts'
import ProblemMdx, { frontmatter } from './problem.mdx'

const problem: Problem = {
  id: 'convergent-or-divergent-series',
  title: String(frontmatter.title),
  kind: 'problem',
  topic: 'calculus-ii',
}

describe('convergent-or-divergent-series MDX', () => {
  it('states the series without widgets', () => {
    expect(frontmatter.title).toBe('Convergent or Divergent Series')
    render(
      <ProblemProvider value={problem}>
        <ProblemMdx components={mdxComponents} />
      </ProblemProvider>,
    )
    expect(screen.getByText(/converges or diverges/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /hint/i })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Your answer')).not.toBeInTheDocument()
  })
})
