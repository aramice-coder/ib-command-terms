import { useState } from 'react'
import { Link } from 'react-router-dom'
import ExampleList from '../components/ExampleList'
import SubmitCopy from '../components/SubmitCopy'
import { getExamples, getProfile, saveProfile } from '../lib/storage'

export default function ProfilePage() {
  const [profile, setProfile] = useState(getProfile)
  const [examples, setExamples] = useState(getExamples)
  // 처음에는 모두 포함이므로 뺀 것만 기억한다.
  const [excluded, setExcluded] = useState<string[]>([])
  const chosen = examples.filter((e) => !excluded.includes(e.id))
  const toggle = (id: string) => setExcluded((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]))

  const update = (patch: Partial<typeof profile>) => {
    const next = { ...profile, ...patch }
    setProfile(next)
    saveProfile(next)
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
      <p className="note">
        이름과 예시는 이 기기의 브라우저에만 저장돼요. 함께 쓰는 컴퓨터라면 다른 사람도 볼 수 있어요.
      </p>

      <h2>내가 쓴 예시 {examples.length}개</h2>
      {!examples.length && (
        <p>
          아직 쓴 예시가 없어요. <Link to="/">반응지시어를 검색해서</Link> 첫 예시를 써 보세요.
        </p>
      )}
      {examples.length > 0 && <SubmitCopy profile={profile} examples={chosen} />}
      <ExampleList
        selection={{ isSelected: (id) => !excluded.includes(id), toggle }}
        examples={examples}
        onChange={() => setExamples(getExamples())}
        showTerm
      />
    </main>
  )
}
