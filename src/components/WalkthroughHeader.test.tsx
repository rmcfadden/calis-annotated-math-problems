import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { WalkthroughHeader } from './WalkthroughHeader.tsx'

describe('WalkthroughHeader', () => {
  it('uses the standard hint and step header', () => {
    render(
      <MemoryRouter>
        <WalkthroughHeader
          problemTitle="Convergent or Divergent Series"
          problemHref="/problem/convergent-or-divergent-series"
          kindLabel="Step 5"
          rule="Product rule of exponents"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('Step 5')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Product rule of exponents' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Convergent or Divergent Series' }),
    ).toHaveAttribute('href', '/problem/convergent-or-divergent-series')
  })

  it('links a rule name without a problem line', () => {
    render(
      <MemoryRouter>
        <WalkthroughHeader
          kindLabel="Step 1"
          rule="Ratio Test"
          ruleHref="/problem/convergent-or-divergent-series/step/1"
          headingLevel={3}
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Ratio Test', level: 3 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ratio Test' })).toHaveAttribute(
      'href',
      '/problem/convergent-or-divergent-series/step/1',
    )
    expect(screen.queryByRole('link', { name: 'Convergent or Divergent Series' })).not.toBeInTheDocument()
  })
})
