'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Sparkles } from 'lucide-react';
import Header from '@/components/layout/Header';
import HeroStrip from '@/components/layout/HeroStrip';
import BottomSheet from '@/components/sheets/BottomSheet';
import SidePanel from '@/components/sheets/SidePanel';
import EventCard from '@/components/events/EventCard';
import HighlightGrid from '@/components/events/HighlightGrid';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { EVENTS, HIGHLIGHTS, TODAY, isPastDate } from '@/lib/data';

const EventCalendar = dynamic(() => import('@/components/calendar/EventCalendar'), {
  ssr: false,
  loading: () => (
    <div
      className="mx-4 rounded-[28px] h-[520px] shimmer"
      style={{ border: '1px solid rgba(255,255,255,0.1)' }}
    />
  ),
});

export default function HomePage() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const futureEvents = useMemo(
    () => EVENTS.filter((event) => !isPastDate(event.date)).slice(0, 5),
    []
  );

  const weekendDates = useMemo(() => {
    const today = new Date(`${TODAY}T00:00:00`);
    const day = today.getDay();
    const saturday = new Date(today);
    saturday.setDate(today.getDate() + ((6 - day + 7) % 7));
    const sunday = new Date(saturday);
    sunday.setDate(saturday.getDate() + 1);
    return [saturday, sunday].map((d) => d.toISOString().slice(0, 10));
  }, []);

  const weekendCount = useMemo(
    () => EVENTS.filter((event) => weekendDates.includes(event.date)).length,
    [weekendDates]
  );

  const recentHighlights = useMemo(
    () =>
      [...HIGHLIGHTS]
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
        .slice(0, 6),
    []
  );

  return (
    <main
      className="min-h-screen"
      style={{ background: 'linear-gradient(180deg, #0F0F1A 0%, #090910 100%)' }}
    >
      <Header />

      <section className="px-4 pt-5 pb-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.12),transparent_20%),radial-gradient(circle_at_100%_20%,rgba(0,212,255,0.1),transparent_25%),radial-gradient(circle_at_0%_100%,rgba(255,0,170,0.08),transparent_30%)] p-5 sm:p-8 shadow-[0_18px_80px_rgba(0,0,0,0.4)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p
                  className="text-xs font-bold uppercase tracking-[0.35em]"
                  style={{ color: 'var(--cyan)', fontFamily: 'var(--font-outfit)' }}
                >
                  Festival pulse
                </p>
                <h1
                  className="mt-4 text-3xl sm:text-4xl font-black leading-tight"
                  style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-outfit)' }}
                >
                  Fest Echo — Sri Lanka’s premium celebration calendar.
                </h1>
                <p
                  className="mt-4 text-sm leading-7 max-w-xl"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  A mobile-first festival experience with bold glowing dates, buttery sheet transitions, and curated event stories for every vibing night.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-black/20 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-3xl bg-gradient-to-br from-var(--saffron) to-var(--cyan) flex items-center justify-center text-white shadow-[0_0_22px_rgba(0,212,255,0.25)]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-bold"
                      style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-outfit)' }}
                    >
                      Live this week
                    </p>
                    <p className="mt-1 text-xs leading-5" style={{ color: 'var(--text-muted)' }}>
                      Discover glowing fest dates and the freshest Sri Lankan lineup.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <StatCard label="Weekend events" value={`${weekendCount}`} accent="cyan" />
                  <StatCard label="Future highlights" value={`${futureEvents.length}`} accent="saffron" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-5">
        <div className="max-w-5xl mx-auto lg:flex lg:items-start lg:gap-8">
          <div className="lg:flex-1">
            <EventCalendar />
          </div>

          {isDesktop && (
            <aside className="mt-6 lg:mt-0 lg:w-[380px]">
              <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(0,212,255,0.1),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.08),transparent_30%)] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.35)]">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-3xl bg-gradient-to-br from-var(--magenta) to-var(--cyan) flex items-center justify-center text-white shadow-[0_0_22px_rgba(0,212,255,0.25)]">
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-bold"
                      style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-outfit)' }}
                    >
                      Festival director
                    </p>
                    <p className="mt-1 text-xs leading-5" style={{ color: 'var(--text-muted)' }}>
                      Curated for immersive nights, event discovery and fast access to magical highlights.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <MiniCard label="Golden moments" value="24k+" color="gold" />
                  <MiniCard label="Emotion score" value="98" color="cyan" />
                  <MiniCard label="Live venues" value="18" color="saffron" />
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <SectionHeader
            title="Next wave"
            subtitle="Vibrant future dates with saffron and cyan energy."
          />

          <div className="grid grid-cols-1 gap-4">
            {futureEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>

          <SectionHeader
            title="Neon highlights"
            subtitle="Stunning past moments with cinematic festival glow."
          />

          <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(255,107,53,0.08),transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(0,212,255,0.08),transparent_25%)] p-4 shadow-[0_18px_70px_rgba(0,0,0,0.35)]">
            <HighlightGrid highlights={recentHighlights} dateLabel="This week" />
          </div>
        </div>
      </section>

      {!isDesktop ? <BottomSheet /> : <SidePanel />}
    </main>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-cyan-400" style={{ color: 'var(--cyan)', fontFamily: 'var(--font-outfit)' }}>
        <span>Festival</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
      <div>
        <h2
          className="text-xl font-bold"
          style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-outfit)' }}
        >
          {title}
        </h2>
        <p className="mt-1 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent: 'saffron' | 'cyan' }) {
  return (
    <div
      className="rounded-[22px] border border-white/10 p-4"
      style={{ background: 'rgba(255,255,255,0.04)' }}
    >
      <p className="text-[11px] uppercase tracking-[0.3em] font-semibold" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}>
        {label}
      </p>
      <p
        className="mt-3 text-2xl font-black"
        style={{ color: accent === 'cyan' ? 'var(--cyan)' : 'var(--saffron)', fontFamily: 'var(--font-outfit)' }}
      >
        {value}
      </p>
    </div>
  );
}

function MiniCard({ label, value, color }: { label: string; value: string; color: 'gold' | 'cyan' | 'saffron' }) {
  const accentColor =
    color === 'gold' ? 'var(--gold)' : color === 'cyan' ? 'var(--cyan)' : 'var(--saffron)';

  return (
    <div className="rounded-3xl border border-white/10 p-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
      <p className="text-[11px] uppercase tracking-[0.28em] font-semibold" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}>
        {label}
      </p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p
          className="text-2xl font-black"
          style={{ color: accentColor, fontFamily: 'var(--font-outfit)' }}
        >
          {value}
        </p>
        <div className="h-10 w-10 rounded-3xl" style={{ background: accentColor, opacity: 0.15 }} />
      </div>
    </div>
  );
}
