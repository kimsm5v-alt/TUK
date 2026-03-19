// PRD 5장 시연용 더미 데이터 10건
import type { Memo } from './types';

const now = Date.now();
const minutesAgo = (m: number) => new Date(now - m * 60_000).toISOString();

export const DUMMY_MEMOS: Memo[] = [
  {
    id: 'dummy-1',
    content: '철수 오늘 수학 시간에 옆자리 친구가 문제를 못 풀고 있는 걸 보고 자발적으로 다가가서 풀이 과정을 하나하나 설명해줌. 평소 내성적인데 이런 모습은 처음이라 인상적이었음.',
    category: 'observation',
    confidence: 0.95,
    entities: { student: '철수' },
    createdAt: minutesAgo(3),
  },
  {
    id: 'dummy-2',
    content: '금요일까지 체험학습 동의서 제출',
    category: 'todo',
    confidence: 0.97,
    entities: { date: '금요일', action: '제출' },
    createdAt: minutesAgo(10),
  },
  {
    id: 'dummy-3',
    content: '이번 달 카드값 87만원 ㅠㅠ',
    category: 'private',
    confidence: 0.91,
    entities: {},
    createdAt: minutesAgo(25),
  },
  {
    id: 'dummy-4',
    content: '오늘 너무 지친다 쉬고 싶다',
    category: 'mindcare',
    confidence: 0.88,
    entities: {},
    createdAt: minutesAgo(40),
  },
  {
    id: 'dummy-5',
    content: '모둠 토론 수업 해볼까? 찬반 주제 정하기',
    category: 'lesson',
    confidence: 0.93,
    entities: {},
    createdAt: minutesAgo(55),
  },
  {
    id: 'dummy-6',
    content: '영희 엄마 전화. 내일 결석 예정',
    category: 'communication',
    confidence: 0.96,
    entities: { student: '영희', date: '내일' },
    createdAt: minutesAgo(70),
  },
  {
    id: 'dummy-7',
    content: '민수 발표할 때 목소리가 많이 작아서 뒷자리에서는 잘 안 들렸지만, 내용 자체는 논리적이고 알찼음. 발표 자신감을 키워줄 수 있는 활동이 필요할 것 같다.',
    category: 'observation',
    confidence: 0.90,
    entities: { student: '민수' },
    createdAt: minutesAgo(90),
  },
  {
    id: 'dummy-8',
    content: '3교시 체육관 집합',
    category: 'todo',
    confidence: 0.92,
    entities: { date: '3교시', action: '집합' },
    createdAt: minutesAgo(120),
  },
  {
    id: 'dummy-9',
    content: '과학 실험에서 모둠별 가설 세우기 활동을 해봤는데 꽤 괜찮았음. 특히 3모둠이 가설을 세우는 과정에서 활발한 토론이 있었고, 실험 결과와 비교하는 것까지 자연스럽게 연결됨.',
    category: 'lesson',
    confidence: 0.89,
    entities: {},
    createdAt: minutesAgo(150),
  },
  {
    id: 'dummy-10',
    content: '철수 쉬는 시간에 혼자 책 읽는 모습이 자주 보임. 교우 관계가 좁은 편인데, 독서 동아리 같은 활동으로 비슷한 관심사의 친구들과 연결해주면 좋겠다.',
    category: 'observation',
    confidence: 0.94,
    entities: { student: '철수' },
    createdAt: minutesAgo(180),
  },
];
