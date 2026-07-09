'use client';

import { motion } from 'framer-motion';
import { Highlight } from '@/lib/types';
import HighlightCard from './HighlightCard';
import { Images } from 'lucide-react';

interface HighlightGridProps {
  highlights: Highlight[];
  dateLabel: string;
}

export default function HighlightGrid({ highlights, dateLabel }: HighlightGridProps) {
  if (highlights.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-16 px-8 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: 'var(--warm-gray)' }}
        >
          <Images className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
        </div>
        <h3
          className="text-base font-bold mb-2"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)' }}
        >
          No memories yet
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          No photos or videos were shared from {dateLabel}. Stay tuned for highlights from upcoming events!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="px-4 py-3">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-2 mb-4"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="w-1 h-5 rounded-full"
          style={{ background: 'linear-gradient(to bottom, var(--deep-red), var(--saffron))' }}
        />
        <span
          className="text-sm font-bold"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)' }}
        >
          Highlights from {dateLabel}
        </span>
        <span
          className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: 'var(--warm-gray)', color: 'var(--text-secondary)' }}
        >
          {highlights.length} moments
        </span>
      </motion.div>

      {/* Masonry grid */}
      <div className="masonry-grid">
        {highlights.map((h, i) => (
          <HighlightCard key={h.id} highlight={h} index={i} />
        ))}
      </div>
    </div>
  );
}
