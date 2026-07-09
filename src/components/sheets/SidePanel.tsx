'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppStore } from '@/lib/store/useAppStore';
import DatePanel from './DatePanel';

export default function SidePanel() {
  const { isPanelOpen, closePanel } = useAppStore();

  return (
    <AnimatePresence>
      {isPanelOpen && (
        <>
          {/* Subtle backdrop */}
          <motion.div
            className="fixed inset-0 z-30"
            style={{ background: 'rgba(26,26,46,0.25)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closePanel}
            aria-hidden="true"
          />

          {/* Side panel */}
          <motion.aside
            id="side-panel"
            role="complementary"
            aria-label="Event details"
            className="fixed right-0 top-0 bottom-0 z-40 flex flex-col"
            style={{
              width: '420px',
              background: 'var(--cream)',
              boxShadow: 'var(--shadow-panel)',
              borderLeft: '1px solid rgba(255,107,53,0.08)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34, mass: 0.9 }}
          >
            {/* Close button */}
            <button
              id="close-side-panel"
              onClick={closePanel}
              aria-label="Close panel"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-90"
              style={{ background: 'var(--warm-gray)' }}
            >
              <X className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
            </button>

            {/* Content */}
            <div className="flex-1 overflow-hidden pt-1">
              <DatePanel />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
