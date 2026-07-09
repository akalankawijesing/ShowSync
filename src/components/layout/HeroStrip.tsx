'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return { emoji: '🌅', text: "What's on today?", energy: 'Morning vibes 🎶' };
  if (hour < 17) return { emoji: '☀️', text: 'Ready to celebrate?', energy: 'Afternoon energy 🏏' };
  return { emoji: '🌙', text: "Tonight's going to be legendary.", energy: 'Night mode 🎉' };
}

const CATEGORY_CHIPS = [
  { label: '🎵 Music',    color: '#FF6B35' },
  { label: '🎭 Cultural', color: '#FF00AA' },
  { label: '🍛 Food',     color: '#F4A261' },
  { label: '🏏 Sports',   color: '#00D4FF' },
  { label: '🎨 Arts',     color: '#9B59B6' },
  { label: '🎉 Festival', color: '#FF6B35' },
];

export default function HeroStrip() {
  const [greeting, setGreeting] = useState({ emoji: '🌅', text: "What's on today?", energy: 'Morning vibes 🎶' });

  useEffect(() => {
    setGreeting(getGreeting());
  }, []);

  return (
    <div className="px-4 pt-5 pb-2 max-w-5xl mx-auto">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-4"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{greeting.emoji}</span>
          <span
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-outfit)' }}
          >
            {greeting.energy}
          </span>
        </div>
        <h2
          className="text-xl font-extrabold leading-tight"
          style={{
            fontFamily: 'var(--font-outfit)',
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
          }}
        >
          {greeting.text}
        </h2>
      </motion.div>

      {/* Category chips — horizontal scroll */}
      <motion.div
        className="flex gap-2 overflow-x-auto pb-1"
        style={{ scrollbarWidth: 'none' }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* "This week" chip — special */}
        <motion.button
          className="shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap"
          style={{
            background: 'linear-gradient(135deg, var(--saffron), var(--magenta))',
            color: 'white',
            boxShadow: '0 0 14px rgba(255,107,53,0.4)',
            fontFamily: 'var(--font-outfit)',
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Zap className="w-3 h-3 fill-white" />
          This Week
        </motion.button>

        {CATEGORY_CHIPS.map((chip, i) => (
          <motion.button
            key={chip.label}
            className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
            style={{
              background: 'var(--surface-raised)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
              fontFamily: 'var(--font-outfit)',
            }}
            whileHover={{
              scale: 1.05,
              borderColor: chip.color,
              color: chip.color,
              boxShadow: `0 0 10px ${chip.color}40`,
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.05 }}
          >
            {chip.label}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
