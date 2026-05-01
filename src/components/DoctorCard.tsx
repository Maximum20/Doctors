import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function DoctorCard({ doctor, isExpanded, onToggle }: DoctorCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.4 }
      }}
      onClick={onToggle}
      className={`relative h-[550px] rounded-[2.5rem] overflow-hidden cursor-pointer group shadow-xl transition-all duration-500 border border-white/20 ${
        isExpanded ? 'shadow-2xl ring-2 ring-slate-800/10' : 'hover:-translate-y-2'
      }`}
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          layout
          src={doctor.image}
          alt={`${doctor.name} ${doctor.surname}`}
          className="w-full h-full object-cover"
          animate={{ scale: isExpanded ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${isExpanded ? 'opacity-40' : 'opacity-80'}`} />
      </div>
      
      {/* Closed State Content */}
      <AnimatePresence>
        {!isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 p-8 flex flex-col justify-end"
          >
            <div className={`inline-block self-start bg-gradient-to-r ${doctor.color} text-[10px] font-bold text-white px-4 py-2 rounded-xl tracking-wider uppercase mb-4 shadow-lg`}>
              {doctor.role}
            </div>
            
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white leading-[1.1] mb-4">
              {doctor.name}<br/>{doctor.surname}
            </h3>
            
            <div className="flex items-center gap-2 text-white/70 group/hint">
              <ArrowRight size={16} className="transition-transform group-hover/hint:translate-x-1" />
              <span className="text-[10px] font-bold tracking-widest uppercase">ДЕТАЛЬНА АНКЕТА</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Details Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-20 bg-white/95 backdrop-blur-xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-1 px-4 pt-4 flex justify-center">
               <div className="w-12 h-1 bg-slate-200 rounded-full" />
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl font-bold text-slate-900 leading-tight">
                      {doctor.name}<br/>{doctor.surname}
                    </h4>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                      {doctor.role}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={onToggle}
                  className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-900 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-slate-400">
                  <p className="italic text-slate-600 text-sm leading-relaxed">
                    "{doctor.bio}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100">
                  <div>
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Досвід</span>
                    <p className="text-xl font-bold text-slate-900">{doctor.experience}</p>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Відділення</span>
                    <p className="text-[11px] font-bold text-slate-800 uppercase">{doctor.department}</p>
                  </div>
                </div>

                <div>
                   <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Освіта</span>
                   <p className="text-xs text-slate-700 font-medium">{doctor.education}</p>
                </div>

                <div>
                   <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Ключові напрямки</span>
                   <div className="flex flex-wrap gap-2">
                     {doctor.specializations.map((spec, i) => (
                       <span key={i} className="px-3 py-1.5 bg-slate-800 text-white text-[9px] font-bold rounded-lg uppercase tracking-wide">
                         {spec}
                       </span>
                     ))}
                   </div>
                </div>

                <div className="pb-4">
                   <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Досягнення</span>
                   <p className="text-xs text-slate-700">{doctor.achievements}</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 pt-0 mt-auto">
               <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-bold uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-colors">
                 Записатися на прийом
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
