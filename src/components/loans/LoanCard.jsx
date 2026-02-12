import React from 'react';
import { CheckCircle, Beer } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export function LoanCard({ loan, onReturn }) {
  return (
    <div className="group bg-gradient-to-r from-blue-500/5 to-transparent border-l-4 border-blue-500 p-4 rounded-2xl hover:bg-blue-500/10 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
            <Beer size={18} className="text-blue-400" />
          </div>
          <div>
            <p className="font-black text-white uppercase text-sm">
              {loan.customerName}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-mono">
                {loan.quantity} botellas
              </span>
              <span className="text-[9px] text-slate-600">
                {formatDate(loan.date)}
              </span>
            </div>
          </div>
        </div>
        
        <button
          onClick={onReturn}
          className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all group"
        >
          <CheckCircle size={18} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
}