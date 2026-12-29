import { useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { BLANK, findTerm, terms, type Term } from '../data/terms'
import ExampleList from '../components/ExampleList'
import TermGlyph from '../components/TermGlyph'
import { getDraft, getExamples, saveDraft, saveExample } from '../lib/storage'

// 한두 단어면 충분한 칸은 한 줄로 시작한다.
const SHORT = new Set(['a', 'b', 'word', 'topic'])

export default function TermPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const term = findTerm(id)
  const pair = findTerm(term?.confusedWith)
  const [examples, setExamples] = useState(getExamples)
  const mine = examples.filter((e) => e.termId === id)
  const refresh = () => setExamples(getExamples())
  const editId = params.get('edit') ?? undefined

  if (!term) {
    return (
      <main className="page">
        <h1>찾는 반응지시어가 없어요</h1>
        <p>
          <Link to="/">검색 화면으로 돌아가기</Link>
        </p>
      </main>
    )
  }

  return (
    <main>
      <div className="term-head">
        <div>
          <h1>
            {term.name} <small>{term.english}</small>
          </h1>
          <p className="meaning">{term.meaning}</p>
          <p className="tip">
            {term.tip} {pair && <Link to={`/term/${pair.id}`}>{pair.name} 보기</Link>}
          </p>
        </div>
        <TermGlyph id={term.id} />
      </div>
      <div className="page">
        <div className="columns">
          <section>
            <h2>이렇게 써요</h2>
            <dl>
              {term.fields.map((f) => (
                <div key={f.key}>
                  <dt>{f.label}</dt>
                  <dd>{term.sample[f.key]}</dd>
                </div>
              ))}
            </dl>
          </section>
          {/* key가 바뀌면 입력 내용을 새로 시작한다. */}
          <ExampleForm key={`${term.id}:${editId}`} term={term} editId={editId} onSaved={refresh} />
        </div>
        {mine.length > 0 && (
          <section className="mine">
            <h2>이 지시어로 쓴 내 예시 {mine.length}개</h2>
            <ExampleList examples={mine} onChange={refresh} />
          </section>
        )}
        <nav className="term-nav" aria-label="다른 반응지시어">
          {terms.map((t) => (
            <Link key={t.id} to={`/term/${t.id}`} aria-current={t.id === term.id ? 'page' : undefined}>
              <TermGlyph id={t.id} />
              {t.name}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}

function ExampleForm({ term, editId, onSaved }: { term: Term; editId?: string; onSaved: () => void }) {
  const navigate = useNavigate()
  const [editing] = useState(() => getExamples().find((e) => e.id === editId && e.termId === term.id))
  const [values, setValues] = useState<Record<string, string>>(() => editing?.values ?? getDraft(term.id))
  const [message, setMessage] = useState('')

  const change = (key: string, value: string) => {
    const next = { ...values, [key]: value }
    setValues(next)
    setMessage('')
    if (!editing) saveDraft(term.id, next)
  }

  // 첫 번째 빈자리를 선택해 두어 바로 입력하면 바뀌게 한다.
  const selectBlank = (key: string, from = 0) => {
    const box = document.getElementById(`field-${key}`) as HTMLTextAreaElement
    const at = box.value.indexOf(BLANK, from)
    box.focus()
    if (at >= 0) box.setSelectionRange(at, at + BLANK.length)
  }

  const insert = (key: string, starter: string) => {
    const before = (values[key] ?? '').trimEnd()
    flushSync(() => change(key, before ? `${before} ${starter}` : starter))
    selectBlank(key, before.length)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const empty = term.fields.find((f) => !values[f.key]?.trim())
    if (empty) {
      setMessage(`‘${empty.label}’ 칸을 채워 주세요.`)
      document.getElementById(`field-${empty.key}`)?.focus()
      return
    }
    const unfinished = term.fields.find((f) => values[f.key].includes(BLANK))
    if (unfinished) {
      setMessage(`‘${unfinished.label}’ 칸의 ${BLANK} 자리를 내 말로 바꿔 주세요.`)
      selectBlank(unfinished.key)
      return
    }
    if (!saveExample(term.id, values, editing?.id)) {
      setMessage('저장하지 못했어요. 브라우저의 저장 공간 설정을 확인해 주세요.')
      return
    }
    if (editing) {
      navigate('/profile')
      return
    }
    setValues({})
    saveDraft(term.id, {})
    onSaved()
    setMessage('저장했어요. 아래에서 바로 볼 수 있어요.')
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>{editing ? '예시 고치기' : '나의 예시 쓰기'}</h2>
      {term.fields.map((f) => (
        <div className="field" key={f.key}>
          <label htmlFor={`field-${f.key}`}>{f.label}</label>
          <textarea
            id={`field-${f.key}`}
            rows={SHORT.has(f.key) ? 1 : 3}
            placeholder={f.hint}
            value={values[f.key] ?? ''}
            onChange={(e) => change(f.key, e.target.value)}
          />
          {f.starters && (
            <div className="starters" role="group" aria-label={`${f.label} 문장 틀`}>
              {f.starters.map((s) => (
                <button type="button" key={s} onClick={() => insert(f.key, s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
      <button className="primary">예시 저장</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  )
}
