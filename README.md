# IB 반응지시어

IB 월드스쿨 수업에서 쓰는 반응지시어(command terms)를 찾아보고, 학생이 직접 예시를 써 보는 웹서비스입니다.

지시어 9개: 분석하시오, 대조하시오, 비교하시오, 해석하시오, 정의하시오, 나열하시오, 서술하시오, 설명하시오, 요약하시오

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 후 dist/ 생성
```

## 스택

Vite, React, TypeScript, React Router. 서버 없이 정적 파일로 배포할 수 있고, 학생의 이름과 예시는 브라우저(localStorage)에만 저장됩니다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `src/data/terms.ts` | 지시어의 뜻, 도움말, 입력 칸, 예시. 수업에 맞게 고칠 때 여기를 수정합니다. |
| `src/lib/storage.ts` | 저장소 계층. 서버를 붙일 때 이 파일을 바꿉니다. |
| `src/lib/submission.ts` | 제출용으로 복사되는 글의 모양 |
| `src/pages/` | 첫 화면, 지시어 화면, 프로필 화면 |
| `src/components/` | 머리글, 검색창 |
| `public/ib-world-school.png` | IB 월드스쿨 로고 |

IB World School 로고는 International Baccalaureate Organization의 상표이며, 사용은 IB의 로고 지침을 따릅니다.
