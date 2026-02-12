import React from 'react';
import { User, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export function AccountCard({ account, bcvRate, onClick }) {
  return (
    <div 
      onClick={() => onClick(account)}
      className="group bg-gradient-to-br from-[#1a1a1a] to-[#141414] border border-white/5 rounded-2xl p-4 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 transition-all cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors">
              <User size={22} className="text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-black text-white uppercase text-sm tracking-tight">
              {account.customerName}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-400">
                {account.items.length} productos
              </span>
              <span className="text-[9px] text-slate-600 font-mono">
                {new Date(account.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>

        <div className="text-right flex items-center gap-2">
          <div>
            <p className="text-xl font-black text-emerald-400 font-mono tracking-tight">
              {formatCurrency(account.total, 'USD')}
            </p>
            <p className="text-[9px] font-mono text-slate-600">
              {formatCurrency(account.total * bcvRate, 'VES')}
            </p>
          </div>
          <ChevronRight size={18} className="text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </div>
  );
}