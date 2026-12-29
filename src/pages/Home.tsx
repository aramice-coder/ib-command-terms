import { useEffect, useState } from 'react'
import SearchBox from '../components/SearchBox'
import Stairs from '../components/Stairs'

export default function Home() {
  const [now, setNow] = useState(() => new Date())

  // 화면을 켜 둔 채 자정이 지나도 날짜가 맞도록 갱신한다.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="home">
      <h1 className="sr-only">IB 반응지시어</h1>
      <div className="home-center">
        <SearchBox />
        <Stairs />
      </div>
      <time className="today" dateTime={now.toLocaleDateString('sv-SE')}>
        {now.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
      </time>
    </main>
  )
}
