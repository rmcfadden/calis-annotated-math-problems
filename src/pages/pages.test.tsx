import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { Home } from './Home.tsx'
import { ProblemPage } from './ProblemPage.tsx'
import { WalkthroughPage } from './WalkthroughPage.tsx'
import { Author, readDataUrl } from './Author.tsx'

function renderPath(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/topic/:slug" element={<Home />} />
        <Route path="/problem/:id" element={<ProblemPage />} />
        <Route path="/problem/:id/:kind/:slug" element={<WalkthroughPage />} />
        <Route path="/author" element={<Author />} />
      </Routes>
    </MemoryRouter>,
  )
}

async function fillAndSubmit(user: ReturnType<typeof userEvent.setup>, file?: File) {
  await user.type(screen.getByLabelText('Title'), 'New problem')
  if (file) {
    fireEvent.change(screen.getByLabelText('Photo'), { target: { files: [file] } })
  }
  fireEvent.submit(screen.getByRole('button', { name: 'Save problem' }).closest('form')!)
}

describe('pages', () => {
  it('lists all problems', () => {
    renderPath('/')
    expect(screen.getByRole('heading', { name: 'Problems' })).toBeInTheDocument()
    expect(screen.getByText('Completing the square')).toBeInTheDocument()
    expect(screen.getByText('Triangle Inequality')).toBeInTheDocument()
    expect(screen.getByText('Partial Fraction Decomposition')).toBeInTheDocument()
    expect(screen.getByText('Convergent or Divergent Series')).toBeInTheDocument()
  })

  it('lists Calculus II notes', () => {
    renderPath('/topic/calculus-ii')
    expect(screen.getByRole('heading', { name: 'Calculus II' })).toBeInTheDocument()
    expect(screen.getByText('Partial Fraction Decomposition')).toBeInTheDocument()
    expect(screen.getByText('Convergent or Divergent Series')).toBeInTheDocument()
  })

  it('renders the series problem', () => {
    renderPath('/problem/convergent-or-divergent-series')
    expect(
      screen.getByRole('heading', { name: 'Convergent or Divergent Series' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Problem 1' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Hint' })).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Notes' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Steps' })).toHaveLength(2)
    expect(screen.getByText(/Substitute/i)).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Ratio Test' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Factorial recurrence' }).length).toBeGreaterThan(
      0,
    )
    expect(screen.getByRole('link', { name: 'Reciprocal' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cross-Cancel' })).toBeInTheDocument()
    expect(screen.getByText(/the common factors/i)).toBeInTheDocument()
    expect(screen.queryByLabelText('Your answer')).not.toBeInTheDocument()
  })

  it('renders the harmonic series as problem 2', () => {
    renderPath('/problem/convergent-or-divergent-series')
    expect(screen.getByRole('heading', { name: 'Problem 2' })).toBeInTheDocument()
    expect(screen.getAllByText(/converges or diverges/i)).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Grouping method' })).toHaveAttribute(
      'href',
      '/problem/convergent-or-divergent-series/hint/grouping-method',
    )
    expect(screen.getByRole('link', { name: 'p-series test' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Method 1: Integral Test' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: 'Method 2: Group terms into infinitely many blocks, each summing up to at least 1/2.',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Powers of 2' })).toHaveAttribute(
      'href',
      '/problem/convergent-or-divergent-series/step/powers-of-2',
    )
    expect(screen.getByRole('link', { name: 'Lower bound' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Partial sums' })).toBeInTheDocument()
    expect(screen.getByText(/meets the conditions/i)).toBeInTheDocument()
    expect(screen.getByText(/sums to at least/i)).toBeInTheDocument()
    expect(screen.getByText('DIVERGES.')).toBeInTheDocument()
    expect(screen.getByText('DIVERGES')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Integral test' }).map((link) => link.getAttribute('href'))).toEqual([
      '/problem/convergent-or-divergent-series/hint/integral-test',
      '/problem/convergent-or-divergent-series/step/integral-test',
    ])
  })

  it('opens a named rule page', () => {
    renderPath('/problem/convergent-or-divergent-series/hint/ratio-test')
    expect(screen.getByRole('heading', { name: 'Ratio Test' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Convergent or Divergent Series' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Coming soon.')).toBeInTheDocument()
    expect(screen.queryByText(/Use the ratio test/i)).not.toBeInTheDocument()
  })

  it('opens a step rule page', () => {
    renderPath('/problem/convergent-or-divergent-series/step/5')
    expect(screen.getByText('Step 5')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Product rule of exponents' })).toBeInTheDocument()
    expect(screen.getByText('Coming soon.')).toBeInTheDocument()
    expect(screen.queryByText(/extra exponent equal to/i)).not.toBeInTheDocument()
  })

  it('shows not found for a missing walkthrough page', () => {
    renderPath('/problem/convergent-or-divergent-series/step/99')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })

  it('shows not found for a walkthrough on a missing problem', () => {
    renderPath('/problem/missing/hint/ratio-test')
    expect(screen.getByRole('heading', { name: 'Problem not found' })).toBeInTheDocument()
  })

  it('handles a missing walkthrough route id', () => {
    render(
      <MemoryRouter>
        <WalkthroughPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Problem not found' })).toBeInTheDocument()
  })

  it('renders the PFD notes as typeset LaTeX', () => {
    renderPath('/problem/partial-fraction-decomposition')
    expect(screen.getByRole('heading', { name: 'Introduction' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Examples' })).toBeInTheDocument()
    expect(screen.getByText(/Worked samples will be added here/)).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('filters algebra', () => {
    renderPath('/topic/algebra')
    expect(screen.getByRole('heading', { name: 'Algebra' })).toBeInTheDocument()
    expect(screen.getByText('Completing the square')).toBeInTheDocument()
    expect(screen.queryByText('Triangle Inequality')).not.toBeInTheDocument()
  })

  it('shows an empty geometry topic', () => {
    renderPath('/topic/geometry')
    expect(screen.getByText(/No problems in this topic yet/)).toBeInTheDocument()
  })

  it('renders an MDX problem page', () => {
    renderPath('/problem/completing-the-square')
    expect(screen.getByRole('heading', { name: 'Completing the square' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /hint/i })).toBeInTheDocument()
  })

  it('renders a photo-only problem page', () => {
    renderPath('/problem/triangle-inequality')
    expect(screen.getByText(/photo-only/i)).toBeInTheDocument()
  })

  it('shows not found', () => {
    renderPath('/problem/missing')
    expect(screen.getByRole('heading', { name: 'Problem not found' })).toBeInTheDocument()
  })

  it('handles a missing route id', () => {
    render(
      <MemoryRouter>
        <ProblemPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Problem not found' })).toBeInTheDocument()
  })

  it('blocks authoring when disabled', () => {
    render(
      <MemoryRouter>
        <Author allowAuthoring={false} />
      </MemoryRouter>,
    )
    expect(screen.getByText(/only available in local development/i)).toBeInTheDocument()
  })

  it('reads a data URL', async () => {
    const url = await readDataUrl(new Blob(['hi'], { type: 'text/plain' }))
    expect(url.startsWith('data:')).toBe(true)
  })

  it('rejects an unsupported photo type', async () => {
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByLabelText('Photo'), {
      target: { files: [new File(['x'], 'x.gif', { type: 'image/gif' })] },
    })
    expect(screen.getByText(/Use a jpg, png, webp, or svg/i)).toBeInTheDocument()
  })

  it('saves a photo through the author form', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'saved' }),
    })
    vi.stubGlobal('fetch', fetchMock)
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    await user.selectOptions(screen.getByLabelText('Topic'), 'algebra')
    await fillAndSubmit(user, new File(['x'], 'x.png', { type: 'image/png' }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalled())
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)).topic).toBe('algebra')
    vi.unstubAllGlobals()
  })

  it('shows an API error', async () => {
    const user = userEvent.setup()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: 'Nope' }),
      }),
    )
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    await fillAndSubmit(user, new File(['x'], 'x.png', { type: 'image/png' }))
    expect(await screen.findByText('Nope')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('shows a fallback error when the body has no message', async () => {
    const user = userEvent.setup()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({}),
      }),
    )
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    await fillAndSubmit(user, new File(['x'], 'x.png', { type: 'image/png' }))
    expect(await screen.findByText('Could not save the problem.')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('clears a photo selection', () => {
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByLabelText('Photo'), {
      target: { files: [new File(['x'], 'x.png', { type: 'image/png' })] },
    })
    expect(screen.getByAltText('Selected problem')).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Photo'), { target: { files: [] } })
    expect(screen.queryByAltText('Selected problem')).not.toBeInTheDocument()
  })

  it('accepts an image with an empty mime type', () => {
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByLabelText('Photo'), {
      target: { files: [new File(['x'], 'x.jpg', { type: '' })] },
    })
    expect(screen.getByAltText('Selected problem')).toBeInTheDocument()
  })

  it('handles a thrown non-error', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue('nope'))
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    await fillAndSubmit(user, new File(['x'], 'x.png', { type: 'image/png' }))
    expect(await screen.findByText('Could not save the problem.')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('rejects a failed file read', async () => {
    class BrokenFileReader {
      onload: ((ev: ProgressEvent<FileReader>) => void) | null = null
      onerror: ((ev: ProgressEvent<FileReader>) => void) | null = null
      error = null
      result = null
      readAsDataURL() {
        queueMicrotask(() => this.onerror?.(new Event('error') as ProgressEvent<FileReader>))
      }
      addEventListener() {}
      removeEventListener() {}
      dispatchEvent() {
        return false
      }
    }
    vi.stubGlobal('FileReader', BrokenFileReader)
    await expect(readDataUrl(new Blob(['x']))).rejects.toThrow('Could not read the image.')
    vi.unstubAllGlobals()
  })

  it('asks for a photo when submitting without one', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Author allowAuthoring />
      </MemoryRouter>,
    )
    await fillAndSubmit(user)
    expect(screen.getByText(/Choose or capture a photo/i)).toBeInTheDocument()
  })
})
