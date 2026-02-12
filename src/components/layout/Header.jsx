import React from 'react';
import { Beer, Edit3, User } from 'lucide-react';

export function Header({ bcvRate, onRateClick }) {
  return (
    <header className="px-4 py-3 bg-gradient-to-r from-[#0f0f0f] to-[#1a1a1a] border-b border-emerald-900/30 flex justify-between items-center sticky top-0 z-40 shadow-xl backdrop-blur-lg">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 transform hover:scale-105 transition-transform">
          <Beer className="text-white drop-shadow-lg" size={22} strokeWidth={2.5} />
        </div>
        <div className="relative">
          <h1 className="text-2xl font-black tracking-tighter leading-none uppercase">
            <span className="text-white">BAMBÚ</span>
            <span className="text-emerald-400 ml-1">POS</span>
          </h1>
          <button 
            onClick={onRateClick}
            className="flex items-center gap-1.5 mt-1 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-full border border-emerald-800/30 hover:border-emerald-500/50 transition-all group"
          >
            <span className="text-[10px] font-mono font-bold text-emerald-400">
              BCV ${bcvRate.toFixed(2)}
            </span>
            <Edit3 size={10} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
          </button>
        </div>
      </div>
      <button className="w-10 h-10 bg-slate-800/50 backdrop-blur rounded-full flex items-center justify-center text-slate-400 border border-slate-700 hover:border-emerald-500/50 hover:text-emerald-400 transition-all">
        <User size={18} />
      </button>
    </header>
  );
}