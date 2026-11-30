import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { katexHtml, MathText } from './math-text.tsx'

describe('math text', () => {
  it('renders display and inline math', () => {
    render(<MathText value={'Let $a_n$ be given.\n\n$$\nL = 0\n$$'} />)
    expect(document.querySelector('.katex-display')).not.toBeNull()
    expect(document.querySelectorAll('.katex').length).toBeGreaterThan(0)
    expect(katexHtml('x^2', false)).toContain('katex')
  })

  it('renders bold and skips empty blocks', () => {
    render(<MathText value={'so the series **CONVERGES ABSOLUTELY.**\n\n\n'} />)
    expect(screen.getByText('CONVERGES ABSOLUTELY.')).toBeInTheDocument()
  })

  it('leaves unmatched dollars as text', () => {
    render(<MathText value={'cost is $5'} />)
    expect(screen.getByText(/cost is \$5/)).toBeInTheDocument()
  })

  it('renders invalid tex without throwing', () => {
    expect(katexHtml('\\notamacro{', true)).toContain('katex')
  })

  it('prefixes a sentence with a linked rule', () => {
    render(
      <MemoryRouter>
        <MathText prefix={<a href="/rule">Cross-Cancel</a>} value={'the common factors $n!$.'} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Cross-Cancel' })).toBeInTheDocument()
    expect(screen.getByText(/the common factors/)).toBeInTheDocument()
  })

  it('prefixes punctuation without an extra space', () => {
    render(<MathText prefix={<span>Ratio Test</span>} value={'. Substitute $a_n$.'} />)
    expect(screen.getByText(/Ratio Test/)).toBeInTheDocument()
    expect(screen.getByText(/Substitute/)).toBeInTheDocument()
  })

  it('prefixes an empty body', () => {
    render(<MathText prefix={<span>Ratio Test</span>} value="" />)
    expect(screen.getByText('Ratio Test')).toBeInTheDocument()
  })

  it('prefixes a display-only body', () => {
    render(<MathText prefix={<span>Identity</span>} value={'$$\n(n+1)! = (n+1) n!\n$$'} />)
    expect(screen.getByText('Identity')).toBeInTheDocument()
    expect(document.querySelector('.katex-display')).not.toBeNull()
  })
})
