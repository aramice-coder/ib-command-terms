import { useState } from 'react'
import type { Example, Profile } from '../lib/storage'
import { submissionText } from '../lib/submission'

export default function SubmitCopy({ profile, examples }: { profile: Profile; examples: Example[] }) {
  const [message, setMessage] = useState('')
  // 브라우저가 복사를 막으면 직접 복사할 수 있게 글을 보여준다.
  const [manual, setManual] = useState('')

  const copy = async () => {
    setManual('')
    const missing = !profile.className.trim() ? 'profile-class' : !profile.name.trim() ? 'profile-name' : ''
    if (missing) {
      setMessage(missing === 'profile-name' ? '이름을 먼저 써 주세요.' : '학년과 반을 먼저 써 주세요.')
      document.getElementById(missing)?.focus()
      return
    }
    if (!examples.length) {
      setMessage('제출할 예시를 하나 이상 골라 주세요.')
      return
    }
    const text = submissionText(profile, examples)
    try {
      await navigator.clipboard.writeText(text)
      setMessage(`예시 ${examples.length}개를 복사했어요. 과제방이나 메신저에 붙여넣으세요.`)
    } catch {
      setManual(text)
      setMessage('자동으로 복사하지 못했어요. 아래 글을 직접 복사해 주세요.')
    }
  }

  return (
    <div className="submit-copy">
      <button type="button" className="primary" onClick={copy}>
        제출용 복사 ({examples.length}개)
      </button>
      <p className="message" role="status">
        {message}
      </p>
      {manual && (
        <textarea aria-label="제출할 글" readOnly rows={8} value={manual} onFocus={(e) => e.target.select()} />
      )}
    </div>
  )
}
