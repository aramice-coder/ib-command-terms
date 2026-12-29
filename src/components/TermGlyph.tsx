import type { ReactNode } from 'react'

// 각 지시어가 요구하는 '생각의 모양'. 장식이 아니라 지시어를 구별하는 단서로 쓴다.
const shapes: Record<string, ReactNode> = {
  // 전체를 조각으로 나누고 서로 잇는다
  analyse: (
    <>
      <circle cx="24" cy="11" r="6" />
      <circle cx="11" cy="36" r="6" />
      <circle cx="37" cy="36" r="6" />
      <path d="m21 17-7 13M27 17l7 13M17 36h14" />
    </>
  ),
  // 서로 다른 두 모양
  contrast: (
    <>
      <circle cx="12" cy="24" r="8" />
      <rect x="28" y="16" width="16" height="16" />
      <path d="M24 8v32" />
    </>
  ),
  // 겹치는 부분이 공통점
  compare: (
    <>
      <circle cx="18" cy="24" r="12" />
      <circle cx="30" cy="24" r="12" />
      <path className="fill" d="M24 13.6a12 12 0 0 1 0 20.8a12 12 0 0 1 0-20.8z" />
    </>
  ),
  // 자료에서 경향을 읽는다
  interpret: (
    <>
      <path d="M7 6v35h35" />
      <path d="m13 33 9-9 6 5 12-16" />
      <path d="M32 12.5l8 .5v8" />
    </>
  ),
  // 뜻의 경계를 정한다
  define: (
    <>
      <path d="M15 8H7v32h8M33 8h8v32h-8" />
      <circle className="fill" cx="24" cy="24" r="4" />
    </>
  ),
  // 짧은 항목을 차례로
  list: (
    <>
      <path d="M18 12h12M18 24h12M18 36h12" />
      <circle className="fill" cx="9" cy="12" r="2" />
      <circle className="fill" cx="9" cy="24" r="2" />
      <circle className="fill" cx="9" cy="36" r="2" />
    </>
  ),
  // 모습을 그림처럼 그린다
  describe: (
    <>
      <rect x="6" y="9" width="36" height="30" />
      <circle cx="16" cy="18" r="3" />
      <path d="m6 34 11-9 7 6 8-10 10 10" />
    </>
  ),
  // 원인에서 결과로
  explain: (
    <>
      <circle className="fill" cx="10" cy="24" r="5" />
      <path d="M19 24h12M26 18l6 6-6 6" />
      <circle cx="39" cy="24" r="5" />
    </>
  ),
  // 여러 줄을 한 줄로
  summarize: (
    <>
      <path d="M7 8h34M7 15h34M7 22h34M24 27v7M20 31l4 4 4-4" />
      <path d="M15 41h18" />
    </>
  ),
}

export default function TermGlyph({ id }: { id: string }) {
  return (
    <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true">
      {shapes[id]}
    </svg>
  )
}
