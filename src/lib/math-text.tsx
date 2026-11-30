import katex from 'katex'
import { Fragment, type ReactNode } from 'react'

export function katexHtml(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, { displayMode, throwOnError: false })
}

function inlinePieces(text: string): ReactNode[] {
  return text.split(/(\$[^$\n]+\$|\*\*[^*]+\*\*)/g).map((piece, index) => {
    if (piece.startsWith('$') && piece.endsWith('$') && piece.length > 2) {
      return (
        <span
          key={index}
          dangerouslySetInnerHTML={{ __html: katexHtml(piece.slice(1, -1), false) }}
        />
      )
    }
    if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4) {
      return <strong key={index}>{piece.slice(2, -2)}</strong>
    }
    return piece
  })
}

function prefixGap(rest: string): string {
  return /^[.,:;!?]/.test(rest) ? '' : ' '
}

export function MathText({ value, prefix }: { value: string; prefix?: ReactNode }) {
  if (!value.trim() && prefix != null) {
    return (
      <div className="problem-prose">
        <p>{prefix}</p>
      </div>
    )
  }
  const blocks = value.split(/(\$\$[\s\S]+?\$\$)/g)
  let prefixUsed = prefix == null
  return (
    <div className="problem-prose">
      {blocks.map((block, index) => {
        if (block.startsWith('$$') && block.endsWith('$$')) {
          const math = (
            <div
              key={prefixUsed ? index : `${index}-math`}
              className="katex-display"
              dangerouslySetInnerHTML={{
                __html: katexHtml(block.slice(2, -2).trim(), true),
              }}
            />
          )
          if (prefixUsed) return math
          prefixUsed = true
          return (
            <Fragment key={index}>
              <p>{prefix}</p>
              {math}
            </Fragment>
          )
        }
        return block
          .split(/\n\n+/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, paragraphIndex) => {
            const content = prefixUsed ? (
              inlinePieces(paragraph)
            ) : (
              <>
                {prefix}
                {prefixGap(paragraph)}
                {inlinePieces(paragraph)}
              </>
            )
            prefixUsed = true
            return <p key={`${index}-${paragraphIndex}`}>{content}</p>
          })
      })}
    </div>
  )
}
