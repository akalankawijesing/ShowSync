'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store/useAppStore';
import { getEventsForDate, getHighlightsForDate, isPastDate, TODAY } from '@/lib/data';
import EventList from '@/components/events/EventList';
import HighlightGrid from '@/components/events/HighlightGrid';
import { EventListSkeleton, HighlightGridSkeleton } from '@/components/ui/SkeletonLoader';
import { CalendarDays, Camera, Clock } from 'lucide-react';

function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-LK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function DatePanel() {
  const { selectedDate, isLoading } = useAppStore();

  const isPast = selectedDate ? isPastDate(selectedDate) : false;
  const isToday = selectedDate === TODAY;

  const events = useMemo(
    () => (selectedDate && !isPast ? getEventsForDate(selectedDate) : []),
    [selectedDate, isPast]
  );

  const highlights = useMemo(
    () => (selectedDate && isPast ? getHighlightsForDate(selectedDate) : []),
    [selectedDate, isPast]
  );

  const dateLabel = selectedDate ? formatDateLabel(selectedDate) : '';

  if (!selectedDate) return null;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Panel header */}
      <div
        className="px-5 py-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(255,107,53,0.1)' }}
      >
        {/* Date label */}
        <div className="flex items-center gap-2 mb-1">
          {isPast ? (
            <Camera className="w-4 h-4 shrink-0" style={{ color: 'var(--saffron)' }} />
          ) : (
            <CalendarDays className="w-4 h-4 shrink-0" style={{ color: 'var(--saffron)' }} />
          )}
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--saffron)', fontFamily: 'var(--font-outfit)' }}
          >
            {isPast ? 'Past Highlights' : isToday ? "Today's Events" : 'Upcoming Events'}
          </span>
        </div>

        <h2
          className="text-lg font-bold leading-tight"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)', letterSpacing: '-0.02em' }}
        >
          {dateLabel}
        </h2>

        {/* Mode toggle indicator */}
        <div className="flex gap-2 mt-3">
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all`}
            style={
              isPast
                ? { background: 'var(--warm-gray)', color: 'var(--text-muted)' }
                : { background: 'rgba(255,107,53,0.1)', color: 'var(--saffron)' }
            }
          >
            <Clock className="w-3 h-3" />
            Future
          </div>
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all`}
            style={
              isPast
                ? { background: 'rgba(255,107,53,0.1)', color: 'var(--saffron)' }
                : { background: 'var(--warm-gray)', color: 'var(--text-muted)' }
            }
          >
            <Camera className="w-3 h-3" />
            Highlights
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pt-2"
            >
              {isPast ? <HighlightGridSkeleton /> : <EventListSkeleton />}
            </motion.div>
          ) : (
            <motion.div
              key={selectedDate}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {isPast ? (
                <HighlightGrid highlights={highlights} dateLabel={dateLabel} />
              ) : (
                <EventList events={events} dateLabel={dateLabel} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
