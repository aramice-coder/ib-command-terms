import { Link } from 'react-router-dom'
import { levels, terms } from '../data/terms'
import TermGlyph from './TermGlyph'

/** 지시어의 위계. 단계가 오를수록 지시어가 많아져 목록 자체가 계단이 된다. */
export default function Stairs() {
  return (
    <ol className="stairs" aria-label="반응지시어의 위계">
      {levels.map((level) => (
        <li key={level.id}>
          <h2>{level.name}</h2>
          <p>{level.description}</p>
          <ul>
            {terms
              .filter((t) => t.level === level.id)
              .map((t) => (
                <li key={t.id}>
                  <Link to={`/term/${t.id}`}>
                    <TermGlyph id={t.id} />
                    {t.name}
                  </Link>
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
