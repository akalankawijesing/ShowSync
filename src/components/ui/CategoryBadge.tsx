'use client';

import { EventCategory } from '@/lib/types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/lib/data';

interface CategoryBadgeProps {
  category: EventCategory;
  size?: 'sm' | 'md';
}

export default function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const color = CATEGORY_COLORS[category];
  const label = CATEGORY_LABELS[category];

  const sizeClasses = size === 'sm'
    ? 'text-[10px] px-2 py-0.5'
    : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full ${sizeClasses}`}
      style={{
        background: `${color}18`,
        color,
        border: `1px solid ${color}30`,
        fontFamily: 'var(--font-outfit)',
      }}
    >
      {label}
    </span>
  );
}
