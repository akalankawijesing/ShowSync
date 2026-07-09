'use client';

import { useRef } from 'react';
import { motion, AnimatePresence, useDragControls, PanInfo } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppStore } from '@/lib/store/useAppStore';
import DatePanel from './DatePanel';

export default function BottomSheet() {
  const { isPanelOpen, closePanel } = useAppStore();
  const dragControls = useDragControls();
  const sheetRef = useRef<HTMLDivElement>(null);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.y > 100 || info.velocity.y > 500) {
      closePanel();
    }
  }

  return (
    <AnimatePresence>
      {isPanelOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(26,26,46,0.45)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closePanel}
            aria-hidden="true"
          />

          {/* Sheet */}
          <motion.div
            ref={sheetRef}
            id="bottom-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Event details"
            className="fixed bottom-0 left-0 right-0 z-50 flex flex-col"
            style={{
              height: '88dvh',
              background: 'var(--cream)',
              borderRadius: '24px 24px 0 0',
              boxShadow: '0 -8px 40px rgba(26,26,46,0.18)',
            }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={handleDragEnd}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34, mass: 0.9 }}
          >
            {/* Drag handle */}
            <div
              className="flex justify-center pt-3 pb-1 shrink-0 cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => dragControls.start(e)}
            >
              <div
                className="w-10 h-1 rounded-full"
                style={{ background: 'rgba(26,26,46,0.18)' }}
              />
            </div>

            {/* Close button */}
            <button
              id="close-bottom-sheet"
              onClick={closePanel}
              aria-label="Close panel"
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
              style={{ background: 'var(--warm-gray)' }}
            >
              <X className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
            </button>

            {/* Content */}
            <div className="flex-1 overflow-hidden">
              <DatePanel />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
