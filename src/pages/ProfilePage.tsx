import { useState } from 'react'
import { Link } from 'react-router-dom'
import { findTerm } from '../data/terms'
import { deleteExample, getExamples, getProfile, saveProfile } from '../lib/storage'

export default function ProfilePage() {
  const [profile, setProfile] = useState(getProfile)
  const [examples, setExamples] = useState(getExamples)

  const update = (patch: Partial<typeof profile>) => {
    const next = { ...profile, ...patch }
    setProfile(next)
    saveProfile(next)
  }

  const remove = (id: string) => {
    if (!window.confirm('이 예시를 삭제할까요? 되돌릴 수 없어요.')) return
    deleteExample(id)
    setExamples(getExamples())
  }

  return (
    <main className="page">
      <h1>내 프로필</h1>
      <div className="profile-fields">
        <div className="field">
          <label htmlFor="profile-name">이름</label>
          <input id="profile-name" value={profile.name} onChange={(e) => update({ name: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="profile-class">학년과 반</label>
          <input id="profile-class" value={profile.className} onChange={(e) => update({ className: e.target.value })} />
        </div>
      </div>
      <p className="note">이름과 예시는 이 기기의 브라우저에만 저장돼요. 함께 쓰는 컴퓨터라면 다른 사람도 볼 수 있어요.</p>

      <h2>내가 쓴 예시 {examples.length}개</h2>
      {!examples.length && (
        <p>
          아직 쓴 예시가 없어요. <Link to="/">반응지시어를 검색해서</Link> 첫 예시를 써 보세요.
        </p>
      )}
      <ul className="examples">
        {examples.map((ex) => {
          const term = findTerm(ex.termId)
          if (!term) return null
          return (
            <li key={ex.id}>
              <h3>{term.name}</h3>
              <dl>
                {term.fields.map((f) => (
                  <div key={f.key}>
                    <dt>{f.label}</dt>
                    <dd>{ex.values[f.key]}</dd>
                  </div>
                ))}
              </dl>
              <div className="actions">
                <time>{new Date(ex.updatedAt).toLocaleDateString('ko-KR')}</time>
                <Link to={`/term/${term.id}?edit=${ex.id}`}>고치기</Link>
                <button onClick={() => remove(ex.id)}>삭제</button>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
