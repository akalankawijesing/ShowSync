'use client';

import { motion } from 'framer-motion';
import { Sparkles, Bell, Search, MapPin } from 'lucide-react';

export default function Header() {
  return (
    <header
      className="glass-dark sticky top-0 z-40 px-4 py-3"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">

        {/* ── Logo ─────────────────────────────────────────────────────────── */}
        <motion.div
          className="flex items-center gap-2.5 select-none"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Icon with neon glow */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FF00AA)',
              boxShadow: '0 0 16px rgba(255,107,53,0.5)',
            }}
          >
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>

          <div>
            <p
              className="text-base leading-tight"
              style={{
                fontFamily: 'var(--font-outfit)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
              }}
            >
              <span className="gradient-text-festival">Fest</span>
              <span style={{ color: 'var(--text-primary)' }}> Echo</span>
            </p>
            <div className="flex items-center gap-1 -mt-0.5">
              <MapPin className="w-2.5 h-2.5" style={{ color: 'var(--cyan)' }} />
              <span
                className="text-[10px] font-semibold tracking-wide"
                style={{ color: 'var(--text-muted)' }}
              >
                Sri Lanka
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── Right actions ─────────────────────────────────────────────────── */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {/* Search */}
          <motion.button
            aria-label="Search events"
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)' }}
            whileTap={{ scale: 0.9 }}
            whileHover={{ borderColor: 'var(--cyan)', boxShadow: 'var(--glow-cyan)' }}
          >
            <Search className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          </motion.button>

          {/* Notifications */}
          <motion.button
            aria-label="Notifications"
            className="w-9 h-9 rounded-xl flex items-center justify-center relative transition-all"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)' }}
            whileTap={{ scale: 0.9 }}
            whileHover={{ borderColor: 'var(--saffron)', boxShadow: 'var(--glow-saffron)' }}
          >
            <Bell className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            {/* Live dot */}
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{
                background: 'var(--saffron)',
                boxShadow: '0 0 6px var(--saffron)',
              }}
            />
          </motion.button>
        </motion.div>
      </div>
    </header>
  );
}
