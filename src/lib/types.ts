export type EventCategory = 'music' | 'cultural' | 'food' | 'sports' | 'arts' | 'festival';

export interface FestEvent {
  id: string;
  title: string;
  date: string; // ISO date 'YYYY-MM-DD'
  startTime: string; // '18:00'
  endTime?: string;
  venue: string;
  city: string;
  description: string;
  category: EventCategory;
  imageUrl?: string;
  mapUrl?: string;
  price?: string;
  featured?: boolean;
}

export type HighlightMediaType = 'photo' | 'video';

export interface Highlight {
  id: string;
  date: string; // ISO date 'YYYY-MM-DD'
  type: HighlightMediaType;
  mediaUrl: string;
  thumbnailUrl?: string;
  caption: string;
  likes: number;
  comments: number;
  author: string;
  authorAvatar?: string;
  duration?: number; // seconds (for video)
}

export interface CalendarEventDot {
  date: string;
  categories: EventCategory[];
}
