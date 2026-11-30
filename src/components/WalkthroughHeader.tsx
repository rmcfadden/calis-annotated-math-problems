import { Link } from 'react-router-dom'

export function WalkthroughHeader({
  problemTitle,
  problemHref,
  kindLabel,
  rule,
  ruleHref,
  headingLevel = 1,
}: {
  problemTitle?: string
  problemHref?: string
  kindLabel: string
  rule: string
  ruleHref?: string
  headingLevel?: 1 | 3
}) {
  const Heading = headingLevel === 1 ? 'h1' : 'h3'
  const heading = (
    <Heading className="mt-2 font-serif text-4xl tracking-tight text-ink">{rule}</Heading>
  )

  return (
    <header>
      <p className="text-xs font-medium tracking-[0.2em] text-ink/50 uppercase">{kindLabel}</p>
      {ruleHref ? (
        <Link to={ruleHref} className="text-ink hover:text-clay">
          {heading}
        </Link>
      ) : (
        heading
      )}
      {problemTitle && problemHref ? (
        <p className="mt-3 text-sm text-ink/55">
          <Link to={problemHref} className="text-clay underline">
            {problemTitle}
          </Link>
        </p>
      ) : null}
    </header>
  )
}
