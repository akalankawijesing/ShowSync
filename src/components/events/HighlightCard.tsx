'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Play, User } from 'lucide-react';
import { Highlight } from '@/lib/types';
import { useAppStore } from '@/lib/store/useAppStore';

interface HighlightCardProps {
  highlight: Highlight;
  index?: number;
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export default function HighlightCard({ highlight, index = 0 }: HighlightCardProps) {
  const { toggleLike, isLiked } = useAppStore();
  const liked = isLiked(highlight.id);
  const likeCount = liked ? highlight.likes + 1 : highlight.likes;

  return (
    <motion.article
      className="masonry-item relative group cursor-pointer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -2 }}
    >
      <div
        className="rounded-2xl overflow-hidden relative"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        {/* Media */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={highlight.mediaUrl}
          alt={highlight.caption}
          className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ display: 'block' }}
          loading="lazy"
        />

        {/* Video play button overlay */}
        {highlight.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)' }}
            >
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
            {highlight.duration && (
              <span
                className="absolute bottom-2 right-2 text-[10px] font-bold text-white px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(0,0,0,0.6)' }}
              >
                {Math.floor(highlight.duration / 60)}:{String(highlight.duration % 60).padStart(2, '0')}
              </span>
            )}
          </div>
        )}

        {/* Gradient overlay (bottom) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

        {/* Bottom info on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="text-white text-[11px] font-medium leading-snug line-clamp-2 mb-1.5">
            {highlight.caption}
          </p>
          <div className="flex items-center gap-1">
            <User className="w-3 h-3 text-white/70" />
            <span className="text-[10px] text-white/70">{highlight.author}</span>
          </div>
        </div>
      </div>

      {/* Like & Comment bar */}
      <div className="flex items-center justify-between px-1 py-1.5">
        {/* Like button */}
        <motion.button
          id={`like-${highlight.id}`}
          onClick={() => toggleLike(highlight.id)}
          className="flex items-center gap-1 transition-all active:scale-90"
          whileTap={{ scale: 0.85 }}
          aria-label={liked ? 'Unlike' : 'Like'}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={liked ? 'liked' : 'not'}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              <Heart
                className="w-3.5 h-3.5"
                style={{
                  fill: liked ? 'var(--deep-red)' : 'none',
                  stroke: liked ? 'var(--deep-red)' : 'var(--text-muted)',
                }}
              />
            </motion.div>
          </AnimatePresence>
          <span
            className="text-[11px] font-semibold"
            style={{ color: liked ? 'var(--deep-red)' : 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}
          >
            {formatCount(likeCount)}
          </span>
        </motion.button>

        {/* Comments */}
        <div className="flex items-center gap-1">
          <MessageCircle className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
          <span
            className="text-[11px] font-semibold"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}
          >
            {formatCount(highlight.comments)}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
