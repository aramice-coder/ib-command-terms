import { findTerm } from '../data/terms'
import type { Example, Profile } from './storage'

/** 메신저, 과제방, 문서 어디에 붙여넣어도 깨지지 않는 서식 없는 글 */
export function submissionText(profile: Profile, examples: Example[]): string {
  const blocks = examples.flatMap((ex) => {
    const term = findTerm(ex.termId)
    return term ? [{ term, ex }] : []
  })
  return [
    `[IB 반응지시어] ${profile.className.trim()} ${profile.name.trim()}`,
    ...blocks.map(({ term, ex }, i) => {
      const lines = term.fields.map((f) => {
        const value = (ex.values[f.key] ?? '').trim()
        return `${f.label}:${value.includes('\n') ? '\n' : ' '}${value}`
      })
      return [`${i + 1}. ${term.name}`, ...lines].join('\n')
    }),
  ].join('\n\n')
}
