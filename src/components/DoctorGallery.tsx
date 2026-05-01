import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Doctor } from '../types';
import DoctorCard from './DoctorCard';

interface DoctorGalleryProps {
  doctors: Doctor[];
}

export default function DoctorGallery({ doctors }: DoctorGalleryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="relative w-full px-6 pb-20 md:px-12">
      {/* Grid Container */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="relative">
               <DoctorCard
                doctor={doctor}
                isExpanded={expandedId === doctor.id}
                onToggle={() => handleToggle(doctor.id)}
              />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {/* If no doctors found */}
      {doctors.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-16 h-16 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100">
            <div className="w-2 h-2 bg-slate-300 rounded-full animate-ping" />
          </div>
          <p className="text-slate-400 font-serif italic text-xl">
            Спеціалістів за вашим запитом не знайдено.
          </p>
        </motion.div>
      )}
      
      {/* Pagination / Dots */}
      <div className="mt-16 flex justify-center gap-3">
         {[...Array(3)].map((_, i) => (
           <motion.div 
             key={i} 
             whileHover={{ scale: 1.2 }}
             className={`w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'w-8 bg-slate-800' : 'bg-slate-200'}`} 
           />
         ))}
      </div>
    </div>
  );
}
