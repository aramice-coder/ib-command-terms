import { useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchTerms } from '../data/terms'
import TermGlyph from './TermGlyph'

export default function SearchBox() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const results = searchTerms(query)

  const go = (index: number) => {
    const term = results[index]
    if (term) navigate(`/term/${term.id}`)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    // 한글 조합 중에 누른 Enter/방향키는 무시한다.
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
      if (!results.length) return
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((i) => (i < 0 ? (step > 0 ? 0 : results.length - 1) : (i + step + results.length) % results.length))
    } else if (e.key === 'Escape') {
      setOpen(false)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (active >= 0) go(active)
      else if (query.trim()) go(0)
      else setOpen(true)
    }
  }

  return (
    <div className="search" role="search">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.500" cy="10.500" r="6.500" />
        <path d="m15.500 15.500 5 5" />
      </svg>
      <input
        id="term-search"
        type="text"
        role="combobox"
        aria-label="반응지시어 검색"
        aria-expanded={open}
        aria-controls="term-results"
        aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `result-${results[active]?.id}` : undefined}
        autoComplete="off"
        placeholder="반응지시어를 검색하세요"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setActive(-1)
          setOpen(e.target.value.trim() !== '')
        }}
        onFocus={() => setOpen(query.trim() !== '')}
        onClick={() => setOpen(query.trim() !== '')}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {open && (
        // mousedown을 막아 클릭 전에 입력창이 포커스를 잃지 않게 한다.
        <div className="results" onMouseDown={(e) => e.preventDefault()}>
          <ul className={results.length > 5 ? 'two-columns' : undefined} id="term-results" role="listbox" aria-label="반응지시어">
            {results.map((t, i) => (
              <li
                key={t.id}
                id={`result-${t.id}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(i)}
              >
                <TermGlyph id={t.id} />
                <strong>{t.name}</strong>
                <span>{t.english}</span>
              </li>
            ))}
          </ul>
          {!results.length && <p role="status">‘{query}’에 맞는 반응지시어가 없어요. 검색어를 지우면 전체 목록이 보여요.</p>}
        </div>
      )}
    </div>
  )
}
