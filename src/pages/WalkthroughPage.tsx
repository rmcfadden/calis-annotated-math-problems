import { Link, useParams } from 'react-router-dom'
import { WalkthroughHeader } from '../components/WalkthroughHeader.tsx'
import { getProblem } from '../lib/problems.ts'
import { getWalkthroughPart } from '../lib/walkthroughs.ts'

export function WalkthroughPage() {
  const { id, kind, slug } = useParams()
  const problem = getProblem(id ?? '')
  const part = getWalkthroughPart(id ?? '', kind, slug)

  if (!problem) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl text-ink">Problem not found</h1>
        <Link to="/" className="mt-4 inline-block text-clay underline">
          Back to all problems
        </Link>
      </div>
    )
  }

  if (!part) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl text-ink">Page not found</h1>
        <Link to={`/problem/${problem.id}`} className="mt-4 inline-block text-clay underline">
          Back to {problem.title}
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl">
      <WalkthroughHeader
        problemTitle={problem.title}
        problemHref={`/problem/${problem.id}`}
        kindLabel={part.label}
        rule={part.rule}
      />
      <p className="mt-8 text-ink/70">Coming soon.</p>
    </article>
  )
}
