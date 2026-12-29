import { Link } from 'react-router-dom'
import { findTerm } from '../data/terms'
import { deleteExample, type Example } from '../lib/storage'

interface Props {
  examples: Example[]
  onChange: () => void
  showTerm?: boolean
  /** 있으면 예시마다 제출 여부를 고르는 체크 칸을 보인다. */
  selection?: { isSelected: (id: string) => boolean; toggle: (id: string) => void }
}

export default function ExampleList({ examples, onChange, showTerm, selection }: Props) {
  const remove = (id: string) => {
    if (!window.confirm('이 예시를 삭제할까요? 되돌릴 수 없어요.')) return
    deleteExample(id)
    onChange()
  }

  return (
    <ul className="examples">
      {examples.map((ex) => {
        const term = findTerm(ex.termId)
        if (!term) return null
        return (
          <li key={ex.id}>
            {showTerm && <h3>{term.name}</h3>}
            <dl>
              {term.fields.map((f) => (
                <div key={f.key}>
                  <dt>{f.label}</dt>
                  <dd>{ex.values[f.key]}</dd>
                </div>
              ))}
            </dl>
            <div className="actions">
              {selection && (
                <label>
                  <input
                    type="checkbox"
                    checked={selection.isSelected(ex.id)}
                    onChange={() => selection.toggle(ex.id)}
                  />
                  제출에 포함
                </label>
              )}
              <time>{new Date(ex.updatedAt).toLocaleDateString('ko-KR')}</time>
              <Link to={`/term/${term.id}?edit=${ex.id}`}>고치기</Link>
              <button onClick={() => remove(ex.id)}>삭제</button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
