import React from 'react';
import { Beer, Cigarette, Snowflake, Database } from 'lucide-react';
import { COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';

const iconMap = {
  Beer: Beer,
  Cigarette: Cigarette,
  Snowflake: Snowflake,
  Database: Database,
};

export function ProductCard({ product, onClick, variant = 'full' }) {
  const Icon = iconMap[product.icon] || Beer;
  const colors = COLORS[product.color] || COLORS.slate;

  if (variant === 'compact') {
    return (
      <div className="bg-slate-900/50 rounded-xl p-3 border border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 ${colors.bg} rounded-lg flex items-center justify-center`}>
              <Icon size={14} className={colors.text} />
            </div>
            <div>
              <p className="font-bold text-xs uppercase">{product.name}</p>
              <p className="text-[8px] text-slate-500 uppercase">{product.type}</p>
            </div>
          </div>
          <p className="font-mono font-bold text-emerald-400 text-sm">
            {formatCurrency(product.price, 'USD')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`
        relative group border border-white/5 p-4 rounded-2xl
        flex flex-col items-center justify-center gap-3
        active:scale-95 transition-all duration-200
        ${colors.bg} hover:border-white/20
      `}
    >
      <div className={`
        p-3 rounded-xl bg-black/30 backdrop-blur
        group-hover:scale-110 transition-transform duration-300
      `}>
        <Icon size={24} className={colors.text} />
      </div>
      
      <div className="text-center">
        <p className="text-xs font-black uppercase leading-tight text-white">
          {product.name}
        </p>
        <p className="text-[9px] uppercase tracking-wider text-slate-400 mb-2">
          {product.type}
        </p>
        <span className="inline-block bg-black/40 backdrop-blur px-3 py-1 rounded-full text-xs font-mono font-bold text-white border border-white/10">
          {formatCurrency(product.price, 'USD')}
        </span>
      </div>

      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}