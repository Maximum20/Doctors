import { Search, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 mb-20">
      <div className="relative group">
        <input
          type="text"
          placeholder="Пошук фахівця за імені або прізвищу..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full h-16 pl-6 pr-12 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200 outline-hidden focus:ring-2 focus:ring-blue-100 transition-all shadow-xs group-hover:shadow-md text-slate-800 placeholder:text-slate-400"
        />
        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
          <Search size={20} />
        </div>
      </div>
      
      <div className="mt-4 flex justify-center">
        <button className="flex items-center gap-1 text-xs font-semibold tracking-wide text-slate-400 hover:text-slate-600 transition-colors uppercase">
          <span>Розширені фільтри</span>
          <ChevronDown size={14} />
        </button>
      </div>
    </div>
  );
}
