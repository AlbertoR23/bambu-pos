import React from 'react';
import { Plus, Users, Trash2 } from 'lucide-react';
import { AccountCard } from './AccountCard';
import { formatCurrency } from '../../utils/formatters';

export function ActiveAccounts({ accounts, bcvRate, onSelect, onNew, onDeleteAccount }) {
  
  const handleDeleteAccount = (e, accountId, customerName) => {
    e.stopPropagation();
    if (window.confirm(`¿Eliminar cuenta de ${customerName}?`)) {
      onDeleteAccount(accountId);
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-xl">
            <Users size={20} className="text-emerald-400" />
          </div>
          <h2 className="text-lg font-black uppercase tracking-tighter bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
            Clientes Activos
          </h2>
        </div>
        
        <button
          onClick={onNew}
          className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-green-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
        >
          <Plus size={16} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          <span>Nuevo</span>
        </button>
      </div>

      <div className="space-y-3">
        {accounts.map(account => (
          <div key={account.id} className="relative group">
            <AccountCard
              account={account}
              bcvRate={bcvRate}
              onClick={onSelect}
            />
            
            {/* Botón de eliminar - solo visible si no tiene productos */}
            {(!account.items || account.items.length === 0) && (
              <button
                onClick={(e) => handleDeleteAccount(e, account.id, account.customerName)}
                className="absolute top-3 right-3 p-2 bg-red-500/10 hover:bg-red-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-all"
                title="Eliminar cuenta"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            )}
          </div>
        ))}

        {accounts.length === 0 && (
          <div className="py-16 text-center border-2 border-dashed border-white/10 rounded-3xl">
            <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-slate-600" />
            </div>
            <p className="text-sm text-slate-600 font-bold uppercase tracking-widest">
              No hay clientes activos
            </p>
            <p className="text-[10px] text-slate-700 mt-2 uppercase">
              Crea una nueva cuenta para comenzar
            </p>
          </div>
        )}
      </div>
    </div>
  );
}