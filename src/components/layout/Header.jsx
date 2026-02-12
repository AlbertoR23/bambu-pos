import React from 'react';
import { Beer, Edit3, User } from 'lucide-react';
import logoBambu from '../../assets/Logo-bambu.png';

export function Header({ bcvRate, onRateClick }) {
  return (
    <header className="px-4 py-3 bg-gradient-to-r from-[#0f0f0f] to-[#1a1a1a] border-b border-emerald-900/30 flex justify-between items-center sticky top-0 z-40 shadow-xl backdrop-blur-lg">
      
      {/* LADO IZQUIERDO - LOGO + INFO */}
      <div className="flex items-center gap-3">
        
        {/* CONTENEDOR DE LOGOS */}
        <div className="flex items-center gap-1">
          {/* ICONO CERVEZA */}
          <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Beer className="text-white drop-shadow-lg" size={22} strokeWidth={2.5} />
          </div>
          
          {/* LOGO BAMBÚ PNG */}
          <div className="w-11 h-11 bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-white/10 shadow-lg">
            <img src={logoBambu} alt="Bambú" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* TEXTO - NOMBRE LEGAL */}
        <div>
          <div className="flex items-center gap-1">
            <h1 className="text-xl font-black tracking-tighter leading-none text-white">
              BAMBÚ
            </h1>
            <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
              POS
            </span>
          </div>
          <p className="text-[8px] font-medium text-slate-500 uppercase tracking-wider leading-tight">
            Bodegón, delicateses y algo más, C.A.
          </p>
          
          {/* TASA BCV */}
          <button 
            onClick={onRateClick}
            className="flex items-center gap-1 mt-1.5 bg-black/40 backdrop-blur px-2 py-0.5 rounded-full border border-emerald-800/30 hover:border-emerald-500/50 transition-all group"
          >
            <span className="text-[9px] font-mono font-bold text-emerald-400">
              BCV ${bcvRate?.toFixed(2) || '60.00'}
            </span>
            <Edit3 size={9} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
          </button>
        </div>
      </div>

      {/* LADO DERECHO - USUARIO */}
      <button className="w-10 h-10 bg-slate-800/50 backdrop-blur rounded-full flex items-center justify-center text-slate-400 border border-slate-700 hover:border-emerald-500/50 hover:text-emerald-400 transition-all">
        <User size={18} />
      </button>
    </header>
  );
}