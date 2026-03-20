# TUK — 기술 아키텍처

> 메인 PRD: [PRD.md](./PRD.md)

기술 스택, 데이터 구조, 더미 데이터, AI 분류 연동에 대한 상세 명세.

---

## 1. 기술 스택 (프로토타입)

| 영역 | 기술 | 비고 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | `npx create-next-app tuk --typescript --tailwind --app` → `npm run dev` |
| 스타일링 | Tailwind CSS | PRD 디자인 토큰을 tailwind.config.ts에 매핑 |
| 상태 관리 | Zustand | 메모리 내 저장. 새로고침 시 초기화 OK. |
| AI 분류 | OpenAI API (GPT-4o-mini) 또는 Claude Haiku API | Next.js Route Handler (`/api/classify`)에서 호출. API 키 서버 사이드 보관. |
| 애니메이션 | Framer Motion | spring 기반 모든 인터랙션 |
| 아이콘 | Lucide Icons (`lucide-react`) | 심플 라인 아이콘 |
| 폰트 | Nunito (로고) + Pretendard (본문) | next/font로 로드 |

> **실행:** `npm run dev` → `localhost:3000`에서 바로 확인. 모바일 시연 시 브라우저 개발자 도구 모바일 뷰 또는 같은 네트워크에서 IP로 접속.

> **프로덕션 전환 계획:** 프로토타입은 Next.js 웹앱으로 빠르게 검증한다. 이후 프로덕션에서는 웹 + 모바일 앱 동시 지원이 목표이며, React Native(Expo)로 iOS/Android 앱을 만들고 웹은 Next.js를 유지하는 구조로 간다. 핵심 로직(Zustand 스토어, AI 분류 호출, 카테고리 상수 등)은 공유 패키지로 분리해두면 전환이 수월하므로, 프로토타입 단계에서부터 UI와 로직을 분리하는 구조를 의식할 것.

---

## 2. 데이터 구조 (인메모리)

```typescript
// Zustand store

interface Memo {
  id: string;                  // uuid
  content: string;
  category: Category;
  confidence: number;          // 0.0 ~ 1.0
  entities: {
    student?: string;
    date?: string;
    action?: string;
  };
  createdAt: Date;
}

type Category =
  | 'observation'     // 학생 관찰
  | 'todo'            // 할 일
  | 'private'         // 개인&비밀
  | 'mindcare'        // 감정 일기장
  | 'lesson'          // 수업 레시피
  | 'communication';  // 외부 소통

interface Store {
  memos: Memo[];
  addMemo: (memo: Memo) => void;
  updateCategory: (id: string, category: Category) => void;
}
```

서버 없음. 앱 종료 시 데이터 초기화. 시연용 더미 데이터 10건을 앱 시작 시 프리로드한다.

---

## 3. 시연용 더미 데이터

앱 실행 시 아래 메모가 미리 들어있어야 한다 (AI 분류 플로우를 바로 보여줄 수 있도록):

```typescript
const DUMMY_MEMOS: Memo[] = [
  { content: "철수 오늘 수학 시간에 친구 풀이 도와줌", category: "observation", confidence: 0.95, entities: { student: "철수" } },
  { content: "금요일까지 체험학습 동의서 제출", category: "todo", confidence: 0.97, entities: { date: "금요일", action: "제출" } },
  { content: "이번 달 카드값 87만원 ㅠㅠ", category: "private", confidence: 0.91, entities: {} },
  { content: "오늘 너무 지친다 쉬고 싶다", category: "mindcare", confidence: 0.88, entities: {} },
  { content: "모둠 토론 수업 해볼까? 찬반 주제 정하기", category: "lesson", confidence: 0.93, entities: {} },
  { content: "영희 엄마 전화. 내일 결석 예정", category: "communication", confidence: 0.96, entities: { student: "영희", date: "내일" } },
  { content: "민수 발표할 때 목소리 작지만 내용 알참", category: "observation", confidence: 0.90, entities: { student: "민수" } },
  { content: "3교시 체육관 집합", category: "todo", confidence: 0.92, entities: { date: "3교시", action: "집합" } },
  { content: "과학 실험 모둠별 가설 세우기 활동 괜찮았음", category: "lesson", confidence: 0.89, entities: {} },
  { content: "철수 쉬는 시간에 혼자 책 읽는 모습 자주 보임", category: "observation", confidence: 0.94, entities: { student: "철수" } },
];
```

---

## 4. AI 분류 연동

### 4.1 API 호출

**서버 사이드 (Route Handler):** `app/api/classify/route.ts`

```typescript
// app/api/classify/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { content } = await req.json();

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: CLASSIFY_PROMPT },
        { role: 'user', content }
      ],
      response_format: { type: 'json_object' }
    })
  });

  const data = await response.json();
  return NextResponse.json(JSON.parse(data.choices[0].message.content));
}
```

**클라이언트 사이드:**

```typescript
// 컴포넌트에서 호출
const classifyMemo = async (content: string) => {
  const res = await fetch('/api/classify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  });
  return res.json(); // → { category, confidence, entities, suggested_todo }
};
```

> API 키는 `.env.local`에 `OPENAI_API_KEY=sk-...`로 저장. 클라이언트에 노출되지 않는다.

### 4.2 분류 프롬프트

```
당신은 한국 초·중·고 교사의 메모를 분류하는 AI입니다.
아래 6개 카테고리 중 가장 적합한 것을 선택하고, 확신도를 0.0~1.0으로 반환하세요.
관련 엔티티(학생명, 날짜, 장소 등)도 추출하세요.

카테고리:
- observation (학생 관찰)
- todo (할 일)
- private (개인&비밀)
- mindcare (감정 일기장)
- lesson (수업 레시피)
- communication (외부 소통)

반드시 아래 JSON 형식으로만 응답하세요:
{
  "category": "카테고리명",
  "confidence": 0.XX,
  "entities": { "student": "이름 또는 null", "date": "날짜 또는 null", "action": "행위 또는 null" },
  "suggested_todo": "할 일 제안 문장 또는 null"
}
```

### 4.3 분류 흐름

1. 사용자가 텍스트 입력 → 전송 버튼 탭
2. 바운스 애니메이션 실행 (즉시, API 응답 기다리지 않음)
3. API 호출 (백그라운드)
4. 응답 수신:
   - `confidence >= 0.85` → 토스트: "✓ 학생 관찰에 저장" (자동 분류)
   - `confidence < 0.85` → 바텀시트: "이 메모, 어디에 넣을까요?" (소프트 분류)
5. 분류 확정 → Zustand store에 메모 추가

### 4.4 AI 요약 API

**서버 사이드 (Route Handler):** `app/api/summarize/route.ts`

```typescript
// app/api/summarize/route.ts
import { NextResponse } from 'next/server';

const PROMPTS = {
  single: "아래 메모를 핵심 1줄로 요약하세요.",
  multi: "아래 메모들을 종합하여 한 문단으로 요약하세요.",
  student: "아래는 {studentName}에 대한 관찰 메모입니다. 1~2줄로 종합 요약하세요.",
  category: "아래는 오늘의 {categoryName} 메모입니다. 핵심만 간결하게 요약하세요.",
};

export async function POST(req: Request) {
  const { memos, mode, studentName, categoryName } = await req.json();

  let systemPrompt = PROMPTS[mode];
  if (studentName) systemPrompt = systemPrompt.replace('{studentName}', studentName);
  if (categoryName) systemPrompt = systemPrompt.replace('{categoryName}', categoryName);

  const userContent = memos.map((m: string, i: number) => `${i + 1}. ${m}`).join('\n');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent }
      ]
    })
  });

  const data = await response.json();
  return NextResponse.json({ summary: data.choices[0].message.content });
}
```
