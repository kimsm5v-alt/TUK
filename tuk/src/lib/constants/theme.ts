// TUK Design System — PRD 7장 기반 (UI/로직 분리: 이 파일은 플랫폼 무관)

export type Category =
  | 'observation'
  | 'todo'
  | 'private'
  | 'mindcare'
  | 'lesson'
  | 'communication';

export const categoryMeta: Record<
  Category,
  { label: string; icon: string; color: string; bg: string; cardBg: string; secret: boolean }
> = {
  observation:   { label: '학생 관찰',   icon: 'Eye',          color: '#0D9B85', bg: '#E6F7F4', cardBg: '#F0FAF7', secret: false },
  todo:          { label: '할 일',       icon: 'ClipboardList', color: '#3182F6', bg: '#E8F3FF', cardBg: '#F5F8FF', secret: false },
  private:       { label: '개인&비밀',   icon: 'Lock',         color: '#8B5CF6', bg: '#F0EAFF', cardBg: '#F8F5FF', secret: true },
  mindcare:      { label: '감정 일기장', icon: 'Heart',        color: '#F43F5E', bg: '#FEE8EC', cardBg: '#FFF5F6', secret: true },
  lesson:        { label: '수업 레시피', icon: 'BookOpen',     color: '#D97706', bg: '#FFF7E6', cardBg: '#FFFBF0', secret: false },
  communication: { label: '외부 소통',   icon: 'Phone',        color: '#0891B2', bg: '#E0F7FA', cardBg: '#F0FAFA', secret: false },
};

// 보관함 탭 순서 (PRD 8.3)
export const STORAGE_TAB_ORDER: Category[] = [
  'observation', 'todo', 'lesson', 'communication', 'private', 'mindcare',
];

// PRD 7.6 spring 설정 (Framer Motion용)
export const springs = {
  sendBounce:  { type: 'spring' as const, damping: 15, stiffness: 150 },
  toast:       { type: 'spring' as const, damping: 20, stiffness: 200 },
  cardExpand:  { type: 'spring' as const, damping: 20, stiffness: 180 },
  segmentPill: { type: 'spring' as const, damping: 20, stiffness: 200 },
  bottomSheet: { type: 'spring' as const, damping: 18, stiffness: 150 },
  secretBlur:  { type: 'spring' as const, damping: 15, stiffness: 120 },
} as const;
