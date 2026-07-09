'use client';

import { motion } from 'framer-motion';
import { FestEvent } from '@/lib/types';
import EventCard from './EventCard';
import { CalendarDays } from 'lucide-react';

interface EventListProps {
  events: FestEvent[];
  dateLabel: string;
}

export default function EventList({ events, dateLabel }: EventListProps) {
  if (events.length === 0) {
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
          <CalendarDays className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
        </div>
        <h3
          className="text-base font-bold mb-2"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)' }}
        >
          Nothing planned yet
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          No events are scheduled for {dateLabel}. Check back soon — something exciting might pop up!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="px-4 py-3 space-y-4">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="w-1 h-5 rounded-full"
          style={{ background: 'linear-gradient(to bottom, var(--saffron), var(--gold))' }}
        />
        <span
          className="text-sm font-bold"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)' }}
        >
          {events.length} Event{events.length !== 1 ? 's' : ''} on {dateLabel}
        </span>
      </motion.div>

      {/* Event cards */}
      {events.map((event, i) => (
        <EventCard key={event.id} event={event} index={i} />
      ))}
    </div>
  );
}
