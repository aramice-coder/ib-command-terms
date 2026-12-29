// 저장소 계층. 지금은 이 브라우저(localStorage)에만 저장합니다.
// 나중에 학급 공유용 서버를 붙일 때 이 파일만 바꾸면 됩니다.
export interface Example {
  id: string
  termId: string
  values: Record<string, string>
  updatedAt: number
}

export interface Profile {
  name: string
  className: string
}

const EXAMPLES = 'component-asset:examples'
const PROFILE = 'component-asset:profile'

function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback
  } catch {
    return fallback
  }
}

/** 저장에 실패하면(용량 초과, 저장 차단 등) false */
function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const getExamples = () => read<Example[]>(EXAMPLES, [])

export function saveExample(termId: string, values: Record<string, string>, id?: string): boolean {
  const next: Example = { id: id ?? crypto.randomUUID?.() ?? String(Date.now()), termId, values, updatedAt: Date.now() }
  return write(EXAMPLES, [next, ...getExamples().filter((e) => e.id !== next.id)])
}

export const deleteExample = (id: string) => write(EXAMPLES, getExamples().filter((e) => e.id !== id))

export const getProfile = () => read<Profile>(PROFILE, { name: '', className: '' })
export const saveProfile = (p: Profile) => write(PROFILE, p)

// 쓰던 글. 다른 화면에 다녀와도 남지만 탭을 닫으면 사라진다.
const draftKey = (termId: string) => `component-asset:draft:${termId}`

export function getDraft(termId: string): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(draftKey(termId)) ?? 'null') ?? {}
  } catch {
    return {}
  }
}

export function saveDraft(termId: string, values: Record<string, string>) {
  try {
    sessionStorage.setItem(draftKey(termId), JSON.stringify(values))
  } catch {
    // 임시 저장은 실패해도 글쓰기를 막지 않는다.
  }
}
