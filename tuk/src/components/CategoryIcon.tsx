'use client';

import {
  Eye,
  ClipboardList,
  Lock,
  Heart,
  BookOpen,
  Phone,
  Tag,
  LucideIcon,
} from 'lucide-react';
import type { Category } from '@/lib/constants/theme';

const iconMap: Record<string, LucideIcon> = {
  // 카테고리 키
  observation: Eye,
  todo: ClipboardList,
  private: Lock,
  mindcare: Heart,
  lesson: BookOpen,
  communication: Phone,
  // 아이콘 이름
  Eye: Eye,
  ClipboardList: ClipboardList,
  Lock: Lock,
  Heart: Heart,
  BookOpen: BookOpen,
  Phone: Phone,
  Tag: Tag,
};

interface Props {
  category?: Category;
  name?: string; // 아이콘 이름으로도 사용 가능
  size?: number;
  color?: string;
}

export default function CategoryIcon({ category, name, size = 16, color }: Props) {
  const key = category || name || 'Tag';
  const Icon = iconMap[key] || Tag;
  return <Icon size={size} color={color} strokeWidth={2} />;
}
