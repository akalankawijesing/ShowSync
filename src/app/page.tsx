'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import HeroStrip from '@/components/layout/HeroStrip';
import BottomSheet from '@/components/sheets/BottomSheet';
import SidePanel from '@/components/sheets/SidePanel';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

// Dynamically import FullCalendar to avoid SSR issues
const EventCalendar = dynamic(() => import('@/components/calendar/EventCalendar'), {
  ssr: false,
  loading: () => (
    <div
      className="mx-4 rounded-2xl h-96 shimmer"
      style={{ border: '1px solid rgba(255,107,53,0.1)' }}
    />
  ),
});

export default function HomePage() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <main className="min-h-dvh" style={{ background: 'var(--cream)' }}>
      {/* Sticky header */}
      <Header />

      {/* Desktop layout: calendar left, panel right */}
      <div className="lg:flex lg:max-w-6xl lg:mx-auto lg:gap-0">
        {/* Left / main column */}
        <div className="lg:flex-1 lg:min-w-0 pb-10">
          {/* Greeting + category chips */}
          <HeroStrip />

          {/* Calendar */}
          <EventCalendar />

          {/* Subtle footer hint */}
          <motion.p
            className="text-center text-xs mt-6 mb-2 px-4"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            ✨ Tap any highlighted date to explore events &amp; memories
          </motion.p>

          {/* Upcoming featured events quick-scroll strip */}
          <UpcomingStrip />
        </div>

        {/* Desktop: side panel lives in layout flow */}
        {isDesktop && (
          <div className="lg:w-[420px] lg:shrink-0">
            <SidePanel />
          </div>
        )}
      </div>

      {/* Mobile: bottom sheet */}
      {!isDesktop && <BottomSheet />}
    </main>
  );
}

// ── Upcoming featured events quick strip ─────────────────────────────────────
import { EVENTS } from '@/lib/data';
import { useAppStore } from '@/lib/store/useAppStore';
import EventCard from '@/components/events/EventCard';

const FEATURED = EVENTS.filter((e) => e.featured).slice(0, 4);

function UpcomingStrip() {
  const { setSelectedDate, openPanel, setLoading } = useAppStore();

  function handleCardClick(date: string) {
    setSelectedDate(date);
    openPanel();
    setLoading(true);
    setTimeout(() => setLoading(false), 650);
  }

  return (
    <section className="mt-6 px-4">
      <motion.div
        className="flex items-center justify-between mb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h2
          className="text-base font-bold"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)', letterSpacing: '-0.02em' }}
        >
          🔥 Featured Events
        </h2>
        <button
          className="text-xs font-semibold"
          style={{ color: 'var(--saffron)', fontFamily: 'var(--font-outfit)' }}
        >
          See all →
        </button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FEATURED.map((event, i) => (
          <div key={event.id} onClick={() => handleCardClick(event.date)} className="cursor-pointer">
            <EventCard event={event} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
