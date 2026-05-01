/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import DoctorGallery from './components/DoctorGallery';
import { DOCTORS } from './data';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = useMemo(() => {
    if (!searchQuery) return DOCTORS;
    const q = searchQuery.toLowerCase();
    return DOCTORS.filter(d => 
      d.name.toLowerCase().includes(q) || 
      d.surname.toLowerCase().includes(q) ||
      d.role.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen medical-gradient overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header */}
      <Header />

      <main className="container mx-auto">
        {/* Title Section */}
        <section className="text-center pt-8 pb-12 px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold text-[#1a365d] mb-4 tracking-tight"
          >
            Наша велика команда
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">
              ВІДДІЛЕННЯ ПРОМЕНЕВОЇ ТЕРАПІЇ
            </span>
            <div className="w-12 h-[2px] bg-slate-200 mt-4 rounded-full" />
          </motion.div>
        </section>

        {/* Search & Filters */}
        <SearchBar onSearch={setSearchQuery} />

        {/* Gallery */}
        <DoctorGallery doctors={filteredDoctors} />
      </main>

      {/* Background Decor - Subtle floating elements */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-blue-200/30 blur-sm animate-pulse" />
        <div className="absolute top-2/3 right-20 w-3 h-3 rounded-full bg-blue-100/40 blur-sm" />
        <div className="absolute bottom-1/4 left-1/2 w-4 h-4 rounded-full bg-slate-100/50 blur-md" />
      </div>

      <footer className="w-full py-12 text-center text-[10px] font-medium text-slate-400 tracking-widest uppercase border-t border-slate-100 mt-20">
        &copy; 2024 Центр Променевої Терапії. Всі права захищені.
      </footer>
    </div>
  );
}
