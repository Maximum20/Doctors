import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-6 py-8 md:px-12">
      <motion.button
        whileHover={{ x: -2 }}
        className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase hover:text-slate-900 transition-colors"
      >
        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
          <ArrowLeft size={14} />
        </div>
        <span>НА ГОЛОВНУ</span>
      </motion.button>
      
      {/* Decorative element or center logo could go here */}
      <div className="w-8 h-8" /> 
    </header>
  );
}
