import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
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
  beforeEach(() => {
    localStorage.clear()
  })

  it('typesets the combined ratio-test write-up', async () => {
    const user = userEvent.setup()
    expect(frontmatter.title).toBe('Convergent or Divergent Series')
    render(
      <ProblemProvider value={problem}>
        <ProblemMdx components={mdxComponents} />
      </ProblemProvider>,
    )
    await user.click(screen.getByRole('button', { name: /solution/i }))
    expect(screen.getByText(/SO THE SERIES CONVERGES ABSOLUTELY/)).toBeInTheDocument()
    expect(screen.getByText(/Expand the factorial/i)).toBeInTheDocument()
    expect(screen.getByText(/reciprocal of the denominator/i)).toBeInTheDocument()
    expect(screen.getByText(/Cross-cancel the common factors/i)).toBeInTheDocument()
    expect(screen.queryByLabelText('Your answer')).not.toBeInTheDocument()
  })
})
