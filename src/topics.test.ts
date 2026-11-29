import { describe, expect, it } from 'vitest'
import { parseTopic, topicById, topicBySlug, TOPICS } from './topics.ts'

describe('topics', () => {
  it('lists the curriculum topics', () => {
    expect(TOPICS).toHaveLength(13)
  })

  it('parses ids and labels', () => {
    expect(parseTopic('Algebra')).toBe('algebra')
    expect(parseTopic('  CALCULUS  ')).toBe('calculus')
    expect(parseTopic('Calculus II')).toBe('calculus-ii')
    expect(parseTopic()).toBeUndefined()
    expect(parseTopic('not-a-topic')).toBeUndefined()
  })

  it('looks up by slug and id', () => {
    expect(topicBySlug('calculus-ii')?.label).toBe('Calculus II')
    expect(topicBySlug('pre-calculus')?.label).toBe('Pre-Calculus')
    expect(topicBySlug(undefined)).toBeUndefined()
    expect(topicById('geometry')?.slug).toBe('geometry')
    expect(topicById(undefined)).toBeUndefined()
  })
})
