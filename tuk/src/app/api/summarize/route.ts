// PRD 6.4 AI 요약 API
import { NextResponse } from 'next/server';

type SummarizeMode = 'single' | 'multi' | 'student' | 'category';

const PROMPTS: Record<SummarizeMode, string> = {
  single: '아래 메모를 핵심 1줄로 요약하세요. 간결하고 명확하게 작성하세요.',
  multi: '아래 메모들을 종합하여 한 문단(2~3문장)으로 요약하세요.',
  student: '아래는 {studentName}에 대한 관찰 메모입니다. 1~2줄로 종합 요약하세요. 학생의 특징과 성장 포인트를 중심으로 작성하세요.',
  category: '아래는 오늘의 {categoryName} 메모입니다. 핵심만 간결하게 요약하세요.',
};

interface SummarizeRequest {
  memos: string[];
  mode: SummarizeMode;
  studentName?: string;
  categoryName?: string;
}

export async function POST(req: Request) {
  try {
    const { memos, mode, studentName, categoryName }: SummarizeRequest = await req.json();

    if (!memos || memos.length === 0) {
      return NextResponse.json({ error: '메모가 없습니다.' }, { status: 400 });
    }

    // 프롬프트 구성
    let systemPrompt = PROMPTS[mode] || PROMPTS.single;
    if (studentName) systemPrompt = systemPrompt.replace('{studentName}', studentName);
    if (categoryName) systemPrompt = systemPrompt.replace('{categoryName}', categoryName);

    const userContent = memos.map((m, i) => `${i + 1}. ${m}`).join('\n');

    // OpenAI API 호출
    if (!process.env.OPENAI_API_KEY) {
      // 폴백: API 키가 없으면 간단한 규칙 기반 요약
      const fallbackSummary = generateFallbackSummary(memos, mode, studentName, categoryName);
      return NextResponse.json({ summary: fallbackSummary });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent },
        ],
        max_tokens: 200,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const fallbackSummary = generateFallbackSummary(memos, mode, studentName, categoryName);
      return NextResponse.json({ summary: fallbackSummary });
    }

    const data = await response.json();
    const summary = data.choices?.[0]?.message?.content?.trim();

    if (!summary) {
      const fallbackSummary = generateFallbackSummary(memos, mode, studentName, categoryName);
      return NextResponse.json({ summary: fallbackSummary });
    }

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Summarize API error:', error);
    return NextResponse.json(
      { error: '요약 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

// 폴백 요약 생성 (API 키 없을 때)
function generateFallbackSummary(
  memos: string[],
  mode: SummarizeMode,
  studentName?: string,
  categoryName?: string
): string {
  if (memos.length === 0) return '요약할 내용이 없습니다.';

  switch (mode) {
    case 'single':
      // 첫 문장만 추출하거나 앞부분 반환
      const firstMemo = memos[0];
      if (firstMemo.length <= 50) return firstMemo;
      return firstMemo.slice(0, 47) + '...';

    case 'multi':
      // 주요 키워드 추출 시뮬레이션
      const keywords = memos.slice(0, 3).map(m => m.slice(0, 20)).join(', ');
      return `${memos.length}개의 메모: ${keywords}...`;

    case 'student':
      return `${studentName || '학생'}에 대한 ${memos.length}건의 관찰 기록이 있습니다.`;

    case 'category':
      return `${categoryName || '카테고리'}에 ${memos.length}건의 메모가 있습니다.`;

    default:
      return memos[0].slice(0, 50);
  }
}
