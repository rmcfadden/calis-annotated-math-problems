import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MathText } from '../../lib/math-text.tsx'
import { useProblem } from '../../lib/problem-context.ts'
import {
  walkthroughGroups,
  walkthroughMethods,
  walkthroughPartPath,
  type WalkthroughPart,
  getWalkthrough,
} from '../../lib/walkthroughs.ts'

function WalkthroughPartView({
  problemId,
  part,
}: {
  problemId: string
  part: WalkthroughPart
}) {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.2em] text-ink/50 uppercase">{part.label}</p>
      <div className="mt-3">
        <MathText
          prefix={
            <Link to={walkthroughPartPath(problemId, part)} className="text-clay underline">
              {part.rule}
            </Link>
          }
          value={part.body}
        />
      </div>
    </div>
  )
}

export function Walkthrough({ number, children }: { number: number; children?: ReactNode }) {
  const problem = useProblem()
  const entry = getWalkthrough(problem.id)?.find((item) => item.number === number)

  return (
    <section className="mt-12">
      <h2 className="font-serif text-3xl tracking-tight text-ink">Problem {number}</h2>
      {children ? <div className="problem-prose mt-4">{children}</div> : null}
      {entry ? (
        <div className="mt-10 space-y-10">
          {walkthroughGroups(entry.parts).map((group) => (
            <section key={group.kind}>
              <h3 className="font-serif text-2xl! tracking-tight text-ink">{group.heading}</h3>
              <div className="mt-6 space-y-10">
                {walkthroughMethods(group.parts).map((chunk, index) => (
                  <div key={`${chunk.method ?? group.kind}-${index}`} className="space-y-10">
                    {chunk.method ? (
                      <h4 className="font-serif text-xl tracking-tight text-ink">{chunk.method}</h4>
                    ) : null}
                    {chunk.parts.map((part) => (
                      <WalkthroughPartView
                        key={`${part.kind}-${part.slug}`}
                        problemId={problem.id}
                        part={part}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </section>
  )
}
