import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { findTerm, terms, type Term } from '../data/terms'
import { getExamples, saveExample } from '../lib/storage'

export default function TermPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const term = findTerm(id)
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
    <main className="page">
      <h1>
        {term.name} <small>{term.english}</small>
      </h1>
      <p className="meaning">{term.meaning}</p>
      <p className="tip">{term.tip}</p>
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
        <ExampleForm key={`${term.id}:${editId}`} term={term} editId={editId} />
      </div>
      <nav className="term-nav" aria-label="다른 반응지시어">
        {terms.map((t) => (
          <Link key={t.id} to={`/term/${t.id}`} aria-current={t.id === term.id ? 'page' : undefined}>
            {t.name}
          </Link>
        ))}
      </nav>
    </main>
  )
}

function ExampleForm({ term, editId }: { term: Term; editId?: string }) {
  const navigate = useNavigate()
  const [editing] = useState(() => getExamples().find((e) => e.id === editId && e.termId === term.id))
  const [values, setValues] = useState<Record<string, string>>(editing?.values ?? {})
  const [message, setMessage] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const empty = term.fields.find((f) => !values[f.key]?.trim())
    if (empty) {
      setMessage(`‘${empty.label}’ 칸을 채워 주세요.`)
      document.getElementById(`field-${empty.key}`)?.focus()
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
    setMessage('저장했어요. 오른쪽 위 프로필에서 볼 수 있어요.')
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>{editing ? '예시 고치기' : '나의 예시 쓰기'}</h2>
      {term.fields.map((f) => (
        <div className="field" key={f.key}>
          <label htmlFor={`field-${f.key}`}>{f.label}</label>
          <textarea
            id={`field-${f.key}`}
            rows={2}
            placeholder={f.hint}
            value={values[f.key] ?? ''}
            onChange={(e) => {
              setValues({ ...values, [f.key]: e.target.value })
              setMessage('')
            }}
          />
        </div>
      ))}
      <button className="primary">예시 저장</button>
      <p className="message" role="status">
        {message}
      </p>
    </form>
  )
}
