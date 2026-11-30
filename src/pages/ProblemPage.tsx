import { Link, useParams } from 'react-router-dom'
import { mdxComponents } from '../components/widgets/mdx-components.ts'
import { MathText } from '../lib/math-text.tsx'
import { ProblemProvider } from '../lib/problem-context.ts'
import { getProblem } from '../lib/problems.ts'
import { getWalkthrough, walkthroughGroups, walkthroughPartPath } from '../lib/walkthroughs.ts'
import { topicById } from '../topics.ts'

export function ProblemPage() {
  const { id } = useParams()
  const problem = getProblem(id ?? '')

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

  const topic = topicById(problem.topic)
  const Mdx = problem.Mdx
  const notes = problem.kind === 'notes'
  const walkthrough = getWalkthrough(problem.id)
  const photo = problem.photoUrl ? (
    <figure className="mt-8 overflow-hidden rounded-md border border-ink/10 bg-paper-2 shadow-sm">
      <img src={problem.photoUrl} alt={problem.title} className="block w-full" />
    </figure>
  ) : null

  return (
    <article className="mx-auto max-w-3xl">
      <p className="text-xs font-medium tracking-[0.2em] text-ink/50 uppercase">
        {topic?.label ?? 'Unsorted'}
        {notes ? ' · Notes' : ''}
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-ink">{problem.title}</h1>
      {notes ? null : photo}
      {Mdx ? (
        <ProblemProvider value={problem}>
          <div className="problem-prose mt-8">
            <Mdx components={mdxComponents} />
          </div>
        </ProblemProvider>
      ) : (
        <p className="mt-8 text-ink/65">
          This problem is photo-only so far. Add a{' '}
          <code className="rounded bg-paper-2 px-1.5 py-0.5 text-sm">problem.mdx</code> beside the
          photo for hints, answers, and other widgets.
        </p>
      )}
      {notes ? photo : null}
      {walkthrough ? (
        <div className="mt-10 space-y-10">
          {walkthroughGroups(walkthrough).map((group) => (
            <section key={group.kind}>
              <h2 className="font-serif text-2xl tracking-tight text-ink">{group.heading}</h2>
              <div className="mt-6 space-y-10">
                {group.parts.map((part) => (
                  <div key={`${part.kind}-${part.slug}`}>
                    <p className="text-xs font-medium tracking-[0.2em] text-ink/50 uppercase">
                      {part.label}
                    </p>
                    <div className="mt-3">
                      <MathText
                        prefix={
                          <Link
                            to={walkthroughPartPath(problem.id, part)}
                            className="text-clay underline"
                          >
                            {part.rule}
                          </Link>
                        }
                        value={part.body}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </article>
  )
}
