import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AppState {
  // ── Calendar ────────────────────────────────────────────────────────────────
  selectedDate: string | null;
  setSelectedDate: (date: string | null) => void;

  // ── Panel / Bottom Sheet ────────────────────────────────────────────────────
  isPanelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;

  // ── Loading ──────────────────────────────────────────────────────────────────
  isLoading: boolean;
  setLoading: (v: boolean) => void;

  // ── Interests ("I'm Interested" toggles) ────────────────────────────────────
  interestedEvents: string[];
  toggleInterest: (eventId: string) => void;
  isInterested: (eventId: string) => boolean;

  // ── Highlight likes (optimistic) ─────────────────────────────────────────────
  likedHighlights: string[];
  toggleLike: (highlightId: string) => void;
  isLiked: (highlightId: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ── Calendar ──────────────────────────────────────────────────────────────
      selectedDate: null,
      setSelectedDate: (date) => set({ selectedDate: date }),

      // ── Panel ─────────────────────────────────────────────────────────────────
      isPanelOpen: false,
      openPanel: () => set({ isPanelOpen: true }),
      closePanel: () => set({ isPanelOpen: false }),

      // ── Loading ───────────────────────────────────────────────────────────────
      isLoading: false,
      setLoading: (v) => set({ isLoading: v }),

      // ── Interests ─────────────────────────────────────────────────────────────
      interestedEvents: [],
      toggleInterest: (eventId) =>
        set((state) => ({
          interestedEvents: state.interestedEvents.includes(eventId)
            ? state.interestedEvents.filter((id) => id !== eventId)
            : [...state.interestedEvents, eventId],
        })),
      isInterested: (eventId) => get().interestedEvents.includes(eventId),

      // ── Likes ─────────────────────────────────────────────────────────────────
      likedHighlights: [],
      toggleLike: (highlightId) =>
        set((state) => ({
          likedHighlights: state.likedHighlights.includes(highlightId)
            ? state.likedHighlights.filter((id) => id !== highlightId)
            : [...state.likedHighlights, highlightId],
        })),
      isLiked: (highlightId) => get().likedHighlights.includes(highlightId),
    }),
    {
      name: 'fest-echo-store',
      storage: createJSONStorage(() => localStorage),
      // Only persist user preferences, not ephemeral UI state
      partialize: (state) => ({
        interestedEvents: state.interestedEvents,
        likedHighlights: state.likedHighlights,
      }),
    }
  )
);
