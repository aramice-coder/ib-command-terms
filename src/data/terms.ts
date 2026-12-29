export interface Field {
  key: string
  label: string
  hint: string
  /** 눌러서 넣는 문장 틀. ○○은 학생이 자기 말로 바꿀 자리다. 나열하시오는 문장으로 쓰지 않으므로 없다. */
  starters?: string[]
}

export const BLANK = '○○'

export interface Term {
  id: string
  name: string
  english: string
  level: 1 | 2 | 3
  /** 지시어가 요구하는 것 */
  meaning: string
  /** 자주 하는 실수 / 헷갈리는 지시어와의 차이 */
  tip: string
  /** 자주 헷갈리는 짝 지시어 */
  confusedWith?: string
  /** 학생이 예시를 쓸 때 채우는 칸. 지시어의 구조를 그대로 따른다. */
  fields: Field[]
  /** 모든 지시어의 예시를 '비와 눈'이라는 한 소재로 통일해 차이가 드러나게 한다. */
  sample: Record<string, string>
}

// 블룸의 분류를 바탕으로 MYP 지시어를 묶은 학교 자료를 따랐다. IB가 정한 공식 서열은 아니다.
// https://static1.squarespace.com/static/52ec6057e4b0f081ced7f862/t/5b7375774fa51a1e232dcdec/1534293369474/MYP+Command+Terms.pdf
export const levels = [
  { id: 1, name: '기억하기', description: '아는 것을 정확히 꺼내요' },
  { id: 2, name: '이해하기', description: '뜻을 풀어 전달해요' },
  { id: 3, name: '분석하기', description: '나누고 이어서 따져요' },
] as const

export const terms: Term[] = [
  {
    id: 'analyse',
    level: 3,
    name: '분석하시오',
    english: 'Analyse',
    meaning: '대상을 요소나 구조로 나누어 핵심이 무엇인지 드러냅니다.',
    tip: '나누기만 하고 끝내지 마세요. 나눈 요소들이 서로 어떻게 연결되는지까지 밝혀야 합니다.',
    fields: [
      { key: 'topic', label: '분석할 대상', hint: '무엇을 나누어 볼까요?' },
      {
        key: 'parts',
        label: '나눈 요소',
        starters: ['○○은/는 크게 ○○와/과 ○○(으)로 나눌 수 있다.'],
        hint: '어떤 요소로 이루어져 있나요?',
      },
      {
        key: 'link',
        label: '요소 사이의 관계',
        starters: ['○○은/는 ○○에 영향을 준다.', '이 관계를 통해 ○○을/를 알 수 있다.'],
        hint: '요소들은 서로 어떻게 연결되나요?',
      },
    ],
    sample: {
      topic: '비가 만들어지는 과정',
      parts: '수증기, 상승하는 공기, 낮은 온도',
      link: '공기가 상승하면 온도가 낮아지고, 그 결과 수증기가 물방울로 바뀐다. 셋 중 하나라도 빠지면 비가 만들어지기 어렵다.',
    },
  },
  {
    id: 'contrast',
    level: 3,
    name: '대조하시오',
    english: 'Contrast',
    meaning: '둘 이상의 대상을 놓고 서로 다른 점을 밝힙니다.',
    confusedWith: 'compare',
    tip: '차이점에 집중하세요. 같은 기준으로 두 대상을 모두 언급해야 합니다.',
    fields: [
      { key: 'a', label: '대상 1', hint: '첫 번째 대상' },
      { key: 'b', label: '대상 2', hint: '두 번째 대상' },
      {
        key: 'diff',
        label: '차이점',
        starters: ['○○은/는 ○○하지만, ○○은/는 ○○하다.', '○○와/과 달리 ○○은/는 ○○하다.', '가장 큰 차이점은 ○○이다.'],
        hint: '어떤 기준에서 어떻게 다른가요?',
      },
    ],
    sample: {
      a: '비',
      b: '눈',
      diff: '비는 액체 상태로 내려 바로 흘러가지만, 눈은 고체 상태로 내려 땅 위에 쌓인다.',
    },
  },
  {
    id: 'compare',
    level: 3,
    name: '비교하시오',
    english: 'Compare',
    meaning: '둘 이상의 대상을 놓고 서로 비슷한 점을 밝힙니다.',
    confusedWith: 'contrast',
    tip: '비교는 비슷한 점, 대조는 다른 점입니다. 두 대상을 끝까지 함께 언급하세요.',
    fields: [
      { key: 'a', label: '대상 1', hint: '첫 번째 대상' },
      { key: 'b', label: '대상 2', hint: '두 번째 대상' },
      {
        key: 'same',
        label: '공통점',
        starters: ['○○와/과 ○○은/는 모두 ○○하다.', '○○처럼 ○○도 ○○하다.', '두 대상의 공통점은 ○○이다.'],
        hint: '어떤 점이 비슷한가요?',
      },
    ],
    sample: {
      a: '비',
      b: '눈',
      same: '비와 눈은 모두 대기 중의 수증기에서 시작되며, 구름에서 땅으로 내려온다.',
    },
  },
  {
    id: 'interpret',
    level: 3,
    name: '해석하시오',
    english: 'Interpret',
    meaning: '주어진 정보에서 경향을 찾고, 아는 것을 활용해 결론을 이끌어 냅니다.',
    tip: '자료를 그대로 옮겨 적는 것은 해석이 아닙니다. 그 자료가 무엇을 뜻하는지 말하세요.',
    fields: [
      { key: 'data', label: '주어진 정보', hint: '어떤 자료, 그림, 글인가요?' },
      {
        key: 'trend',
        label: '발견한 경향',
        starters: ['가장 눈에 띄는 점은 ○○이다.', '○○이/가 점점 ○○한다.'],
        hint: '무엇이 눈에 띄나요?',
      },
      {
        key: 'conclusion',
        label: '결론',
        starters: ['이 자료는 ○○을/를 보여 준다.', '따라서 ○○(이)라고 볼 수 있다.'],
        hint: '그래서 무엇을 알 수 있나요?',
      },
    ],
    sample: {
      data: '서울의 월별 강수량 그래프',
      trend: '7월과 8월의 막대가 다른 달보다 훨씬 높다.',
      conclusion: '서울의 비는 여름에 집중되므로, 이 시기에 홍수 대비가 특히 중요하다.',
    },
  },
  {
    id: 'define',
    level: 1,
    name: '정의하시오',
    english: 'Define',
    meaning: '단어, 구절, 개념의 정확한 뜻을 밝힙니다.',
    tip: '예를 드는 것만으로는 정의가 되지 않습니다. 다른 것과 구별되는 특징을 넣으세요.',
    fields: [
      { key: 'word', label: '정의할 말', hint: '어떤 단어나 개념인가요?' },
      {
        key: 'definition',
        label: '정확한 뜻',
        starters: ['○○은/는 ○○을/를 뜻한다.', '○○(이)란 ○○하는 것이다.'],
        hint: '“…은/는 …이다”로 써 보세요.',
      },
    ],
    sample: {
      word: '비',
      definition: '비는 대기 중의 수증기가 물방울이 되어 땅으로 떨어지는 현상이다.',
    },
  },
  {
    id: 'list',
    level: 1,
    name: '나열하시오',
    english: 'List',
    meaning: '설명을 덧붙이지 않고 짧은 답을 차례로 제시합니다.',
    tip: '이유나 설명은 쓰지 않습니다. 짧고 빠짐없이 적으세요.',
    fields: [
      { key: 'topic', label: '나열할 주제', hint: '무엇을 늘어놓을까요?' },
      { key: 'items', label: '항목', hint: '한 줄에 하나씩 써 보세요.' },
    ],
    sample: { topic: '하늘에서 내리는 물의 종류', items: '비\n눈\n우박\n진눈깨비' },
  },
  {
    id: 'describe',
    level: 2,
    name: '서술하시오',
    english: 'Describe',
    meaning: '상황, 사건, 모습, 과정을 자세히 그려 냅니다.',
    confusedWith: 'explain',
    tip: '서술은 “어떠한가”, 설명은 “왜 그러한가”입니다. 이유보다 모습과 순서를 자세히 쓰세요.',
    fields: [
      { key: 'topic', label: '서술할 대상', hint: '어떤 상황이나 모습인가요?' },
      {
        key: 'detail',
        label: '자세한 모습',
        starters: ['○○에는 ○○이/가 있다.', '먼저 ○○하고, 이어서 ○○한다.', '○○은/는 ○○한 모습이다.'],
        hint: '읽는 사람이 떠올릴 수 있게 써 보세요.',
      },
    ],
    sample: {
      topic: '소나기가 내리는 운동장',
      detail:
        '하늘이 갑자기 어두워지더니 굵은 빗방울이 쏟아진다. 금세 운동장 곳곳에 물웅덩이가 생기고, 십 분쯤 지나자 비가 그치며 햇빛이 비친다.',
    },
  },
  {
    id: 'explain',
    level: 2,
    name: '설명하시오',
    english: 'Explain',
    meaning: '이유나 원인을 포함하여 자세히 밝힙니다.',
    confusedWith: 'describe',
    tip: '“왜냐하면”, “그 결과”로 이어지는 문장이 있는지 확인하세요. 이유가 없으면 서술에 그칩니다.',
    fields: [
      { key: 'topic', label: '설명할 현상', hint: '무슨 일이 일어나나요?' },
      {
        key: 'reason',
        label: '이유나 원인',
        starters: ['왜냐하면 ○○하기 때문이다.', '○○의 원인은 ○○이다.'],
        hint: '왜 그런가요?',
      },
      {
        key: 'result',
        label: '그래서 생기는 결과',
        starters: ['그 결과 ○○하게 된다.', '이 때문에 ○○이/가 달라진다.'],
        hint: '그 결과 어떻게 되나요?',
      },
    ],
    sample: {
      topic: '겨울에는 비 대신 눈이 내리기도 한다.',
      reason: '왜냐하면 구름에서 땅까지의 기온이 낮아 얼음 결정이 녹지 않기 때문이다.',
      result: '그 결과 얼음 결정이 눈송이 모양 그대로 땅에 닿는다.',
    },
  },
  {
    id: 'summarize',
    level: 2,
    name: '요약하시오',
    english: 'Summarize',
    meaning: '전체 내용에서 중심 주제나 요점을 뽑아 간추립니다.',
    tip: '세부 예시와 내 의견은 빼고, 원래 내용의 핵심만 남기세요.',
    fields: [
      { key: 'source', label: '원래 내용', hint: '어떤 글, 영상, 수업 내용인가요?' },
      {
        key: 'summary',
        label: '한두 문장 요약',
        starters: ['이 내용의 핵심은 ○○이다.', '한마디로 ○○(이)라고 할 수 있다.'],
        hint: '핵심만 남겨 보세요.',
      },
    ],
    sample: {
      source: '물이 증발해 구름이 되고, 비나 눈으로 내려 강과 바다로 흘러간 뒤 다시 증발한다는 과학 교과서의 한 단원',
      summary: '물은 상태를 바꾸며 땅과 하늘 사이를 끊임없이 순환한다.',
    },
  },
]

export const findTerm = (id?: string) => terms.find((t) => t.id === id)

export function searchTerms(query: string): Term[] {
  const q = query.trim().toLowerCase().replace(/\s+/g, '')
  if (!q) return terms
  const hit = (s: string) => s.toLowerCase().replace(/\s+/g, '').includes(q)
  const byName = terms.filter((t) => hit(t.name) || hit(t.english))
  const byMeaning = terms.filter((t) => !byName.includes(t) && hit(t.meaning))
  return [...byName, ...byMeaning]
}
