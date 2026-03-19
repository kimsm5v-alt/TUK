// PRD 4장 데이터 구조 (플랫폼 무관)

import type { Category } from '../constants/theme';

export type { Category };

export interface Memo {
  id: string;
  content: string;
  category: Category;
  confidence: number; // 0.0 ~ 1.0
  entities: {
    student?: string;
    date?: string;
    action?: string;
  };
  createdAt: string; // ISO string (JSON 직렬화 호환)
}
