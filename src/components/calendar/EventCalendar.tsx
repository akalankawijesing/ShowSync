'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useAppStore } from '@/lib/store/useAppStore';
import { getCalendarDots, CATEGORY_COLORS, isPastDate, TODAY } from '@/lib/data';
import { CalendarEventDot, EventCategory } from '@/lib/types';
import { RefreshCw, Zap } from 'lucide-react';

/* ── Dot color overrides for dark mode ──────────────────────────────────── */
const DARK_DOT_COLORS: Record<EventCategory, string> = {
  music:    '#FF6B35',
  cultural: '#FF00AA',
  food:     '#F4A261',
  sports:   '#00D4FF',
  arts:     '#9B59B6',
  festival: '#FF6B35',
};

/* ── Glow shadows per category ──────────────────────────────────────────── */
const DOT_GLOWS: Record<EventCategory, string> = {
  music:    '0 0 6px #FF6B35, 0 0 12px rgba(255,107,53,0.6)',
  cultural: '0 0 6px #FF00AA, 0 0 12px rgba(255,0,170,0.6)',
  food:     '0 0 6px #F4A261, 0 0 12px rgba(244,162,97,0.6)',
  sports:   '0 0 6px #00D4FF, 0 0 12px rgba(0,212,255,0.6)',
  arts:     '0 0 6px #9B59B6, 0 0 12px rgba(155,89,182,0.6)',
  festival: '0 0 6px #FF6B35, 0 0 12px rgba(255,107,53,0.6)',
};

const DOTS_DATA: CalendarEventDot[] = getCalendarDots();
const MAX_DOTS = 3;

/* ── Glowing dot group ──────────────────────────────────────────────────── */
function DotGroup({ categories }: { categories: EventCategory[] }) {
  const shown = categories.slice(0, MAX_DOTS);
  return (
    <div className="flex items-center justify-center gap-1 mt-1 pb-1">
      {shown.map((cat, i) => (
        <span
          key={cat}
          className="w-2 h-2 rounded-full shrink-0 dot-pulse"
          style={{
            background: DARK_DOT_COLORS[cat],
            boxShadow: DOT_GLOWS[cat],
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      {categories.length > MAX_DOTS && (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ background: '#606070' }}
        />
      )}
    </div>
  );
}

/* ── Weekend banner ──────────────────────────────────────────────────────── */
function getThisWeekendDates(): string[] {
  const today = new Date();
  const day = today.getDay(); // 0=Sun, 6=Sat
  const dates: string[] = [];
  // Saturday
  const sat = new Date(today);
  sat.setDate(today.getDate() + ((6 - day + 7) % 7));
  // Sunday
  const sun = new Date(sat);
  sun.setDate(sat.getDate() + 1);
  [sat, sun].forEach((d) => {
    dates.push(d.toISOString().split('T')[0]);
  });
  return dates;
}

function WeekendBanner({ eventCount }: { eventCount: number }) {
  if (eventCount === 0) return null;
  return (
    <motion.div
      className="mx-4 mb-3 float"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div
        className="relative overflow-hidden rounded-2xl px-4 py-3 flex items-center justify-between gap-3"
        style={{
          background: 'linear-gradient(135deg, rgba(255,107,53,0.15) 0%, rgba(255,0,170,0.15) 50%, rgba(0,212,255,0.15) 100%)',
          border: '1px solid rgba(255,107,53,0.25)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Animated sweep shimmer */}
        <div
          className="absolute inset-0 pointer-events-none glow-sweep"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)',
          }}
        />

        <div className="flex items-center gap-2.5 relative">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--saffron), var(--magenta))', boxShadow: 'var(--glow-saffron)' }}
          >
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <div>
            <p
              className="text-sm font-bold"
              style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-primary)' }}
            >
              This Weekend 🎉
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {eventCount} event{eventCount !== 1 ? 's' : ''} happening near you
            </p>
          </div>
        </div>

        <motion.button
          className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, var(--saffron), var(--magenta))',
            color: 'white',
            fontFamily: 'var(--font-outfit)',
          }}
          whileTap={{ scale: 0.94 }}
          whileHover={{ boxShadow: 'var(--glow-saffron)' }}
        >
          Explore
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ── Pull-to-refresh indicator ──────────────────────────────────────────── */
function PullIndicator({ progress, isRefreshing }: { progress: number; isRefreshing: boolean }) {
  if (progress <= 0 && !isRefreshing) return null;
  return (
    <div
      className="flex items-center justify-center py-2 transition-all"
      style={{ height: isRefreshing ? 48 : Math.min(progress * 48, 48), overflow: 'hidden' }}
    >
      <RefreshCw
        className="w-5 h-5 spin-glow"
        style={{
          color: 'var(--cyan)',
          filter: 'drop-shadow(0 0 6px var(--cyan))',
          opacity: isRefreshing ? 1 : progress,
        }}
      />
    </div>
  );
}

/* ── Main Calendar ──────────────────────────────────────────────────────── */
export default function EventCalendar() {
  const calendarRef = useRef<FullCalendar>(null);
  const { selectedDate, setSelectedDate, openPanel, setLoading } = useAppStore();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const touchStartY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Build dot map
  const dotMap = useRef<Map<string, EventCategory[]>>(new Map());
  useEffect(() => {
    DOTS_DATA.forEach(({ date, categories }) => dotMap.current.set(date, categories));
  }, []);

  // Weekend event count
  const weekendDates = getThisWeekendDates();
  const weekendCount = weekendDates.reduce(
    (acc, d) => acc + (dotMap.current.get(d)?.length ?? 0),
    0
  );

  // Date tap handler
  const handleDateClick = useCallback(
    (info: { dateStr: string }) => {
      setSelectedDate(info.dateStr);
      openPanel();
      setLoading(true);
      setTimeout(() => setLoading(false), 700);
    },
    [setSelectedDate, openPanel, setLoading]
  );

  // ── Pull-to-refresh touch handlers ──
  function handleTouchStart(e: React.TouchEvent) {
    touchStartY.current = e.touches[0].clientY;
  }

  function handleTouchMove(e: React.TouchEvent) {
    const scrollTop = containerRef.current?.scrollTop ?? 0;
    if (scrollTop > 0) return; // only trigger when at the top
    const dy = e.touches[0].clientY - touchStartY.current;
    if (dy > 0) {
      setPullProgress(Math.min(dy / 80, 1));
    }
  }

  async function handleTouchEnd() {
    if (pullProgress >= 1 && !isRefreshing) {
      setIsRefreshing(true);
      // Simulate refresh delay
      await new Promise((r) => setTimeout(r, 1200));
      setIsRefreshing(false);
    }
    setPullProgress(0);
  }

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull-to-refresh indicator */}
      <PullIndicator progress={pullProgress} isRefreshing={isRefreshing} />

      {/* Weekend banner */}
      <WeekendBanner eventCount={weekendCount} />

      {/* Calendar card */}
      <motion.div
        className="mx-4 rounded-3xl overflow-hidden"
        style={{
          background: 'var(--surface)',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* ── Header bar ── */}
        <div
          className="px-5 pt-5 pb-3 flex items-center justify-between"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-outfit)' }}
            >
              📅 Tap a date
            </span>
          </div>
          {/* Live event count badge */}
          <motion.div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            style={{
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
            animate={{ boxShadow: ['0 0 0px rgba(0,212,255,0)', '0 0 12px rgba(0,212,255,0.3)', '0 0 0px rgba(0,212,255,0)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--cyan)', boxShadow: '0 0 6px var(--cyan)' }} />
            <span className="text-[10px] font-bold" style={{ color: 'var(--cyan)', fontFamily: 'var(--font-outfit)' }}>
              {DOTS_DATA.length} dates live
            </span>
          </motion.div>
        </div>

        {/* ── FullCalendar ── */}
        <div className="px-3 pb-1">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{ left: 'prev', center: 'title', right: 'next' }}
            height="auto"
            dateClick={handleDateClick}
            firstDay={1}
            dayCellContent={(arg) => {
              const dateStr = arg.date.toISOString().split('T')[0];
              const categories = dotMap.current.get(dateStr);
              const isToday = dateStr === TODAY;
              const isPast = isPastDate(dateStr);
              const isSelected = dateStr === selectedDate;
              const isWeekend = weekendDates.includes(dateStr);

              return (
                <div className="flex flex-col items-center w-full py-0.5">
                  {/* Day number */}
                  <span
                    className="w-7 h-7 flex items-center justify-center rounded-full text-sm font-bold transition-all duration-200"
                    style={{
                      fontFamily: 'var(--font-outfit)',
                      ...(isToday
                        ? {
                            background: 'linear-gradient(135deg, var(--saffron), var(--magenta))',
                            color: 'white',
                            boxShadow: 'var(--glow-saffron)',
                          }
                        : isSelected
                        ? {
                            background: 'var(--surface-high)',
                            color: 'var(--cyan)',
                            boxShadow: '0 0 0 2px var(--cyan)',
                          }
                        : isWeekend && !isPast
                        ? { color: 'var(--gold)' }
                        : isPast
                        ? { color: 'var(--text-dim)', opacity: 0.6 }
                        : { color: 'var(--text-secondary)' }),
                    }}
                  >
                    {arg.dayNumberText}
                  </span>

                  {/* Neon event dots */}
                  {categories && <DotGroup categories={categories} />}
                </div>
              );
            }}
          />
        </div>

        {/* ── Legend ── */}
        <div
          className="px-5 py-3 flex flex-wrap gap-x-4 gap-y-1.5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          {(Object.entries(DARK_DOT_COLORS) as [EventCategory, string][]).slice(0, 5).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: color, boxShadow: `0 0 5px ${color}` }}
              />
              <span
                className="text-[10px] font-medium capitalize"
                style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-outfit)' }}
              >
                {cat}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
