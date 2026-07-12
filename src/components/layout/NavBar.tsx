// components/layout/navbar.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Plus, User, Heart, Ticket, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-slate-200/80 shadow-sm'
            : 'bg-slate-900 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* --- LOGO & SEARCH INTERACTION --- */}
            <div className="flex items-center gap-6 flex-1 md:flex-initial">
              <a href="#" className="flex items-center gap-2 shrink-0">
                <span className="font-black text-xl tracking-tight">
                  <span className={isScrolled ? 'text-slate-900' : 'text-white'}>Fest</span>
                  <span className="text-blue-600">Echo</span>
                </span>
              </a>

              {/* Persistent Quick Search Bar */}
              <div className={`hidden md:flex items-center gap-2 max-w-xs px-3 py-1.5 rounded-lg border text-sm transition-all ${
                isScrolled 
                  ? 'bg-slate-50 border-slate-200 focus-within:border-blue-500 text-slate-800' 
                  : 'bg-white/10 border-white/10 focus-within:border-blue-500/50 text-slate-200'
              }`}>
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Quick search..." 
                  className="bg-transparent focus:outline-none w-full placeholder-slate-400 text-xs"
                />
              </div>
            </div>

            {/* --- DESKTOP NAV ITEMS --- */}
            <div className="hidden md:flex items-center gap-5">
              <a 
                href="#" 
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                Explore Events
              </a>
              
              <a 
                href="#" 
                className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                  isScrolled ? 'text-blue-600 hover:text-blue-700' : 'text-blue-400 hover:text-blue-300'
                }`}
              >
                <Plus className="w-4 h-4" /> Create Event
              </a>

              <span className={`h-4 w-px ${isScrolled ? 'bg-slate-200' : 'bg-white/10'}`} />

              {/* USER PROFILE DROPDOWN */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className={`flex items-center gap-2 p-1 rounded-full border transition-all ${
                    isScrolled 
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white text-xs font-bold shadow-inner">
                    SL
                  </div>
                </button>

                <AnimatePresence>
                  {isProfileDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsProfileDropdownOpen(false)} />
                      
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-20 overflow-hidden"
                      >
                        <div className="px-4 py-2.5 border-b border-slate-50">
                          <p className="text-xs text-slate-400">Signed in as</p>
                          <p className="text-sm font-bold text-slate-800 truncate">developer@festecho.lk</p>
                        </div>
                        <a href="#" className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                          <Ticket className="w-4 h-4 text-slate-400" /> My Tickets
                        </a>
                        <a href="#" className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                          <Heart className="w-4 h-4 text-slate-400" /> Liked Events
                        </a>
                        <a href="#" className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                          <User className="w-4 h-4 text-slate-400" /> Organizer Dashboard
                        </a>
                        <div className="border-t border-slate-50 mt-1.5 pt-1.5">
                          <button className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50/50 transition-colors">
                            <LogOut className="w-4 h-4" /> Log out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* --- MOBILE BURGER ACTION --- */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* --- MOBILE DRAWER --- */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 pt-3 pb-6 space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-sm">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input type="text" placeholder="Search events..." className="bg-transparent focus:outline-none w-full" />
                </div>
                <a href="#" className="block px-3 py-2 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all">
                  Explore Events
                </a>
                <a href="#" className="block px-3 py-2 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all">
                  My Tickets
                </a>
                <a href="#" className="block px-3 py-2 rounded-lg text-base font-medium text-blue-600 bg-blue-50/50 font-semibold transition-all">
                  + Create Event
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      
      {/* Structural Offset spacer */}
      <div className="h-16" />
    </>
  );
}