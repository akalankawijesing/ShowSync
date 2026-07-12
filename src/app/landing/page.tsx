// app/fest-echo/page.tsx
"use client";

import React, { useState, useRef, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import Navbar from '@/components/layout/NavBar';
import { 
  Search, 
  MapPin, 
  Calendar as CalendarIcon, 
  SlidersHorizontal, 
  ArrowRight, 
  Music, 
  Utensils, 
  Sparkles, 
  Theater, 
  Compass, 
  TrendingUp,
  Heart,
  Grid,
  RefreshCw, 
  Zap 
} from 'lucide-react';

// --- TS Types ---
type EventCategory = 'music' | 'cultural' | 'food' | 'sports' | 'arts' | 'nightlife' | 'festival';

interface EventItem {
  id: number;
  title: string;
  date: string; // Used for UI display
  dateKey: string; // Format: 'YYYY-MM-DD' for calendar mapping
  location: string;
  price: string;
  category: EventCategory;
  image: string;
  tag: string;
}

// --- Static Constants & Overrides ---
const CATEGORIES = [
  { id: 'all', label: 'All Events', icon: Compass },
  { id: 'music', label: 'Concerts & Music', icon: Music },
  { id: 'food', label: 'Food & Festivals', icon: Utensils },
  { id: 'arts', label: 'Theatre & Arts', icon: Theater },
  { id: 'nightlife', label: 'Nightlife', icon: Sparkles },
];

const LOCATIONS = ['All Sri Lanka', 'Colombo', 'Kandy', 'Galle', 'Negombo', 'Hikkaduwa'];

const DARK_DOT_COLORS: Record<EventCategory, string> = {
  music:    '#FF6B35',
  cultural: '#FF00AA',
  food:     '#F4A261',
  sports:   '#00D4FF',
  arts:     '#9B59B6',
  festival: '#FF6B35',
  nightlife:'#9254DE'
};

const DOT_GLOWS: Record<EventCategory, string> = {
  music:    '0 0 6px #FF6B35, 0 0 12px rgba(255,107,53,0.6)',
  cultural: '0 0 6px #FF00AA, 0 0 12px rgba(255,0,170,0.6)',
  food:     '0 0 6px #F4A261, 0 0 12px rgba(244,162,97,0.6)',
  sports:   '0 0 6px #00D4FF, 0 0 12px rgba(0,212,255,0.6)',
  arts:     '0 0 6px #9B59B6, 0 0 12px rgba(155,89,182,0.6)',
  festival: '0 0 6px #FF6B35, 0 0 12px rgba(255,107,53,0.6)',
  nightlife:'0 0 6px #9254DE, 0 0 12px rgba(146,84,222,0.6)',
};

const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Echoes of Paradise: Live Acoustic Session',
    date: 'Sat, Jul 25 • 6:30 PM',
    dateKey: '2026-07-25',
    location: 'Viharamahadevi Amphitheatre, Colombo',
    price: 'LKR 3,500',
    category: 'music',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80',
    tag: 'Trending'
  },
  {
    id: 2,
    title: 'Colombo Street Food Fiesta 2026',
    date: 'Fri, Aug 07 • 4:00 PM',
    dateKey: '2026-08-07',
    location: 'Green Path, Colombo 07',
    price: 'Free Entry',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    tag: 'Selling Fast'
  },
  {
    id: 3,
    title: 'Kandy Esala Cultural Rhythm Showcase',
    date: 'Sun, Aug 16 • 7:00 PM',
    dateKey: '2026-08-16',
    location: 'Kandy Cultural Centre',
    price: 'LKR 2,000',
    category: 'arts',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    tag: 'Cultural'
  },
  {
    id: 4,
    title: 'Deep House Sunset Session',
    date: 'Sat, Aug 22 • 5:00 PM',
    dateKey: '2026-08-22',
    location: "Doctor's House, Madiha",
    price: 'LKR 4,500',
    category: 'nightlife',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
    tag: 'Beach Party'
  },
  {
    id: 5,
    title: 'Baila & Brass Fusion Night',
    date: 'Fri, Sep 04 • 7:30 PM',
    dateKey: '2026-09-04',
    location: 'Galle Face Hotel, Colombo',
    price: 'LKR 5,000',
    category: 'music',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
    tag: 'Premium'
  },
  {
    id: 6,
    title: 'Ceylon Tea & Dessert Pairing Masterclass',
    date: 'Sun, Sep 13 • 3:00 PM',
    dateKey: '2026-09-13',
    location: 'One Galle Face, Colombo',
    price: 'LKR 7,500',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    tag: 'Exclusive'
  }
];

// Helper calculations
function getThisWeekendDates(): string[] {
  const today = new Date();
  const day = today.getDay();
  const dates: string[] = [];
  const sat = new Date(today);
  sat.setDate(today.getDate() + ((6 - day + 7) % 7));
  const sun = new Date(sat);
  sun.setDate(sat.getDate() + 1);
  [sat, sun].forEach((d) => {
    dates.push(getLocalDateKey(d));
  });
  return dates;
}

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// --- Inner Subcomponents ---
function DotGroup({ categories }: { categories: EventCategory[] }) {
  const MAX_DOTS = 3;
  const shown = categories.slice(0, MAX_DOTS);
  return (
    <div className="flex items-center justify-center gap-1 mt-1 pb-1">
      {shown.map((cat, i) => (
        <span
          key={cat}
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            background: DARK_DOT_COLORS[cat] || '#606070',
            boxShadow: DOT_GLOWS[cat] || 'none',
          }}
        />
      ))}
      {categories.length > MAX_DOTS && (
        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#606070' }} />
      )}
    </div>
  );
}

export default function FestEchoLanding() {
  // Navigation & Filtering States
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Sri Lanka');
  const [favorites, setFavorites] = useState<number[]>([]);
  
  // Calendar Specific States
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const calendarRef = useRef<FullCalendar>(null);

  const dotMap = useMemo(() => {
    const updatedMap = new Map<string, EventCategory[]>();
    EVENTS.forEach((event) => {
      const currentArr = updatedMap.get(event.dateKey) || [];
      if (!currentArr.includes(event.category)) {
        currentArr.push(event.category);
      }
      updatedMap.set(event.dateKey, currentArr);
    });
    return updatedMap;
  }, []);

  const weekendDates = useMemo(() => getThisWeekendDates(), []);
  const weekendCount = useMemo(
    () => weekendDates.reduce((acc, d) => acc + (dotMap.get(d)?.length ?? 0), 0),
    [weekendDates, dotMap]
  );

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  }, []);

  const filteredEvents = useMemo(
    () =>
      EVENTS.filter((event) => {
        const matchesCategory = activeCategory === 'all' || event.category === activeCategory;
        const matchesLocation =
          selectedLocation === 'All Sri Lanka' || event.location.includes(selectedLocation);
        const matchesSearch =
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSelectedDate = !selectedDate || event.dateKey === selectedDate;

        return matchesCategory && matchesLocation && matchesSearch && matchesSelectedDate;
      }),
    [activeCategory, selectedLocation, searchQuery, selectedDate]
  );

  const handleDateClick = useCallback((info: { dateStr: string }) => {
    setSelectedDate(prev => prev === info.dateStr ? null : info.dateStr);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden bg-slate-900 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,123,255,0.15),transparent_45%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20 mb-6"
            >
              <TrendingUp className="w-4 h-4" /> The Pulse of Sri Lankan Entertainment
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
            >
              Don’t miss out on <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                unforgettable moments
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg text-slate-300 mb-10 max-w-xl font-normal leading-relaxed"
            >
              Find and book tickets for concert tours, underground beach parties, cultural festivals, and food tracks across Sri Lanka.
            </motion.p>
          </div>

          {/* --- SEARCH BAR FILTER ROW --- */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl bg-white p-2 rounded-2xl shadow-xl border border-slate-200/80 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
          >
            <div className="md:col-span-5 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-slate-100">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input 
                type="text" 
                placeholder="Search events, artists, or vibes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full focus:outline-none text-slate-800 placeholder-slate-400 text-sm bg-transparent"
              />
            </div>

            <div className="md:col-span-4 flex items-center gap-3 px-4 py-2">
              <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
              <select 
                value={selectedLocation} 
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full focus:outline-none text-slate-700 bg-transparent text-sm appearance-none cursor-pointer font-medium"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="text-slate-900">{loc}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 w-full">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 px-6 rounded-xl transition-all duration-200 shadow-md shadow-blue-600/10 active:scale-[0.98] flex items-center justify-center gap-2">
                Find Events <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN INTERACTIVE CONTAINER --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        {/* Unified Toolbar Wrapper */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200 mb-10">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth -mx-4 px-4 md:mx-0 md:px-0 py-1">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-medium border transition-all duration-150 shrink-0 ${
                    isActive 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/10' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Layout Controls Selector */}
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <div className="bg-slate-200/70 p-1 rounded-xl flex gap-1">
              <button 
                onClick={() => { setViewMode('grid'); setSelectedDate(null); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Grid className="w-3.5 h-3.5" /> Feed View
              </button>
              <button 
                onClick={() => setViewMode('calendar')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === 'calendar' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <CalendarIcon className="w-3.5 h-3.5" /> Calendar View
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" /> Filters
            </button>
          </div>
        </div>

        {/* --- DYNAMIC VIEW DISPATCHER --- */}
        <div>
          {viewMode === 'calendar' ? (
            /* --- CALENDAR INTEGRATED SPLIT-SCREEN LAYOUT --- */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Dark Embedded Calendar Module Wrapper */}
              <div className="lg:col-span-7 bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800 text-white">
                <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 tracking-wider uppercase">📅 Discovery Matrix</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Select a glowing date node to filter results</p>
                  </div>
                  {selectedDate && (
                    <button 
                      onClick={() => setSelectedDate(null)} 
                      className="text-xs text-blue-400 hover:underline font-medium"
                    >
                      Clear Date Filter
                    </button>
                  )}
                </div>

                {weekendCount > 0 && (
                  <div className="mb-4 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-xl p-3 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-orange-400" /> {weekendCount} events scheduled this weekend!</span>
                  </div>
                )}

                <div className="calendar-dark-theme-override">
                  <FullCalendar
                    ref={calendarRef}
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={{ left: 'prev', center: 'title', right: 'next' }}
                    height="auto"
                    dateClick={handleDateClick}
                    firstDay={1}
                    dayCellContent={(arg) => {
                      const dateStr = getLocalDateKey(arg.date);
                      const categories = dotMap.get(dateStr);
                      const isSelected = dateStr === selectedDate;
                      
                      return (
                        <div className="flex flex-col items-center w-full py-1 cursor-pointer">
                          <span 
                            className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold transition-all ${
                              isSelected ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-offset-2 ring-offset-slate-900 ring-blue-400' : 'text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            {arg.dayNumberText}
                          </span>
                          {categories && <DotGroup categories={categories} />}
                        </div>
                      );
                    }}
                  />
                </div>
              </div>

              {/* Stream list sidecar feed for selected/filtered items */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  {selectedDate ? `Events on ${selectedDate}` : 'Filtered View Summary'}
                  <span className="text-xs px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full font-normal">
                    {filteredEvents.length} items
                  </span>
                </h3>

                {filteredEvents.length > 0 ? (
                  <div className="space-y-4 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredEvents.map(event => (
                      <motion.div 
                        layout 
                        key={event.id}
                        className="bg-white p-4 rounded-2xl border border-slate-200 flex gap-4 hover:shadow-md transition-shadow"
                      >
                        <img src={event.image} alt={event.title} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                        <div className="flex flex-col justify-between overflow-hidden">
                          <div>
                            <span className="text-[10px] text-blue-600 uppercase font-bold tracking-wider">{event.tag}</span>
                            <h4 className="font-bold text-sm text-slate-900 truncate mt-0.5">{event.title}</h4>
                            <p className="text-xs text-slate-500 truncate mt-1">{event.location}</p>
                          </div>
                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                            <span className="text-xs font-black text-slate-900">{event.price}</span>
                            <span className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">Book Now →</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white border border-dashed rounded-2xl text-slate-400 text-sm p-6">
                    No active bookings or events align with this dynamic parameter cross-section.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* --- RENDER STANDARD FEEDS GRID VIEW --- */
            <>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2.5">
                  Upcoming Events 
                  <span className="text-sm font-normal text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                    {filteredEvents.length} found
                  </span>
                </h2>
              </div>

              {filteredEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {filteredEvents.map((event) => (
                    <motion.article 
                      layout
                      key={event.id}
                      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:shadow-xl transition-all duration-300 relative"
                    >
                      {/* Card Media Header */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img 
                          src={event.image} 
                          alt={event.title}
                          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-slate-900 text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-md shadow-sm border border-slate-100">
                          {event.tag}
                        </span>

                        <button 
                          onClick={() => toggleFavorite(event.id)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white text-slate-600 hover:text-red-500 transition-colors"
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(event.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>

                      {/* Content Section */}
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 mb-2">
                          <CalendarIcon className="w-3.5 h-3.5" />
                          {event.date}
                        </div>
                        
                        <h3 className="font-bold text-base text-slate-900 tracking-tight leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          <a href="#">{event.title}</a>
                        </h3>
                        
                        <div className="flex items-start gap-1.5 text-xs text-slate-500 mb-4 mt-auto">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-sm font-extrabold text-slate-900">{event.price}</span>
                          <span className="text-xs font-bold text-blue-600 group-hover:text-blue-700 group-hover:underline cursor-pointer">
                            Book Tickets
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 border border-dashed border-slate-300 rounded-2xl bg-white">
                  <Compass className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-slate-800 mb-1">No events match your criteria</h3>
                  <p className="text-sm text-slate-500">Try adjusting your search query or selecting a different location parameter.</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* --- LOCAL ORGANIZER CTA --- */}
        <section className="mt-24 bg-gradient-to-br from-blue-50 via-white to-slate-50 rounded-3xl p-8 md:p-12 border border-blue-100/70 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-sm">
          <div className="max-w-xl relative z-10">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">Hosting an event in Sri Lanka?</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fest Echo offers comprehensive localized payouts, zero-friction ticketing setups, and embedded analytics tools explicitly configured for local business ecosystems.
            </p>
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md shrink-0 relative z-10">
            Create an Event
          </button>
        </section>

      </main>
    </div>
  );
}