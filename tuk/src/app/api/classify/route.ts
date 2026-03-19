import { NextResponse } from 'next/server';

const CLASSIFY_PROMPT = `당신은 한국 초·중·고 교사의 메모를 분류하는 AI입니다.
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
}`;

export async function POST(req: Request) {
  const { content } = await req.json();

  if (!content || typeof content !== 'string') {
    return NextResponse.json({ error: 'content is required' }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  // API 키가 없으면 규칙 기반 폴백 분류 (시연용)
  if (!apiKey) {
    return NextResponse.json(fallbackClassify(content));
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: CLASSIFY_PROMPT },
          { role: 'user', content },
        ],
        response_format: { type: 'json_object' },
      }),
    });

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    return NextResponse.json(result);
  } catch {
    // API 실패 시 폴백
    return NextResponse.json(fallbackClassify(content));
  }
}

// ─── 규칙 기반 폴백 분류 (API 키 없을 때 시연용) ───
function fallbackClassify(content: string) {
  const text = content.toLowerCase();

  const rules: { keywords: string[]; category: string; confidence: number }[] = [
    { keywords: ['엄마', '아빠', '학부모', '전화', '상담', '연락'], category: 'communication', confidence: 0.91 },
    { keywords: ['수업', '모둠', '토론', '실험', '활동', '교과', '단원'], category: 'lesson', confidence: 0.90 },
    { keywords: ['까지', '제출', '마감', '준비', '회의', '집합', '공문'], category: 'todo', confidence: 0.92 },
    { keywords: ['지친', '힘들', '쉬고', '스트레스', '우울', '기분'], category: 'mindcare', confidence: 0.88 },
    { keywords: ['카드값', '월급', '개인', '비밀', '돈', '쇼핑'], category: 'private', confidence: 0.89 },
    { keywords: ['발표', '관찰', '학생', '태도', '행동', '도와', '읽'], category: 'observation', confidence: 0.93 },
  ];

  // 학생 이름 추출 (한글 2~3글자)
  const studentMatch = content.match(/([가-힣]{2,3})\s*(이|가|은|는|의|를|을|에게|한테|이가)?/);
  const commonWords = ['오늘', '내일', '이번', '다음', '금요', '수업', '학생', '선생', '엄마', '아빠'];
  const student = studentMatch && !commonWords.some((w) => studentMatch[1].includes(w))
    ? studentMatch[1]
    : null;

  for (const rule of rules) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      // 2개 이상 카테고리에 매칭되면 confidence 낮춤
      const matchCount = rules.filter((r) =>
        r.keywords.some((kw) => text.includes(kw))
      ).length;

      const confidence = matchCount > 1
        ? 0.65 + Math.random() * 0.15  // 0.65~0.80 → 소프트 분류 트리거
        : rule.confidence;

      return {
        category: rule.category,
        confidence: Math.round(confidence * 100) / 100,
        entities: { student, date: null, action: null },
        suggested_todo: null,
      };
    }
  }

  // 매칭 안 되면 학생 관찰로 (낮은 confidence → 바텀시트)
  return {
    category: 'observation',
    confidence: 0.60,
    entities: { student, date: null, action: null },
    suggested_todo: null,
  };
}
