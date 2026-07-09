'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, ExternalLink, Heart, Ticket } from 'lucide-react';
import { FestEvent } from '@/lib/types';
import { useAppStore } from '@/lib/store/useAppStore';
import CategoryBadge from '@/components/ui/CategoryBadge';

const EVENT_IMAGES: Record<string, string> = {
  music:    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600',
  cultural: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=600',
  food:     'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600',
  sports:   'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
  arts:     'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600',
  festival: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600',
};

interface EventCardProps {
  event: FestEvent;
  index?: number;
}

export default function EventCard({ event, index = 0 }: EventCardProps) {
  const { toggleInterest, isInterested } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const interested = mounted ? isInterested(event.id) : false;
  const imageUrl = event.imageUrl || EVENT_IMAGES[event.category];

  return (
    <motion.article
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'var(--warm-white)',
        boxShadow: 'var(--shadow-card)',
        border: '1px solid rgba(255,107,53,0.07)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -2, boxShadow: 'var(--shadow-hover)' }}
      layout
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Featured badge */}
        {event.featured && (
          <div
            className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[10px] font-bold flex items-center gap-1"
            style={{ background: 'linear-gradient(135deg, var(--saffron), var(--gold))' }}
          >
            ⭐ Featured
          </div>
        )}

        {/* Price chip */}
        {event.price && (
          <div
            className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold"
            style={{ background: 'rgba(0,0,0,0.55)', color: '#FFD700', backdropFilter: 'blur(8px)' }}
          >
            {event.price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <CategoryBadge category={event.category} size="sm" />

        <h3
          className="mt-2 text-base font-bold leading-snug"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--dark)' }}
        >
          {event.title}
        </h3>

        {/* Time & Venue */}
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--saffron)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {event.startTime}{event.endTime ? ` – ${event.endTime}` : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--saffron)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {event.venue}, {event.city}
            </span>
          </div>
        </div>

        {/* Description */}
        <p
          className="mt-2.5 text-xs leading-relaxed line-clamp-2"
          style={{ color: 'var(--text-secondary)' }}
        >
          {event.description}
        </p>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          {/* I'm Interested */}
          <motion.button
            id={`interest-${event.id}`}
            onClick={() => toggleInterest(event.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: interested
                ? 'linear-gradient(135deg, var(--saffron), var(--gold))'
                : 'var(--warm-gray)',
              color: interested ? 'white' : 'var(--text-secondary)',
              fontFamily: 'var(--font-outfit)',
            }}
            whileTap={{ scale: 0.96 }}
            layout
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={interested ? 'interested' : 'not'}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Heart
                  className="w-4 h-4"
                  style={{ fill: interested ? 'white' : 'none', stroke: interested ? 'white' : 'currentColor' }}
                />
                {interested ? "I'm Going! 🎉" : "I'm Interested"}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Map link */}
          {event.mapUrl && (
            <motion.a
              id={`map-${event.id}`}
              href={event.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in maps"
              className="w-10 h-10 flex items-center justify-center rounded-xl shrink-0"
              style={{ background: 'var(--warm-gray)' }}
              whileTap={{ scale: 0.93 }}
              whileHover={{ background: 'rgba(255,107,53,0.12)' }}
            >
              <ExternalLink className="w-4 h-4" style={{ color: 'var(--saffron)' }} />
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
