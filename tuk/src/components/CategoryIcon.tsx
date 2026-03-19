'use client';

import { Eye, ClipboardList, Lock, Heart, BookOpen, Phone } from 'lucide-react';
import type { Category } from '@/lib/constants/theme';

const iconMap = {
  observation: Eye,
  todo: ClipboardList,
  private: Lock,
  mindcare: Heart,
  lesson: BookOpen,
  communication: Phone,
} as const;

interface Props {
  category: Category;
  size?: number;
  color?: string;
}

export default function CategoryIcon({ category, size = 16, color }: Props) {
  const Icon = iconMap[category];
  return <Icon size={size} color={color} strokeWidth={2} />;
}
