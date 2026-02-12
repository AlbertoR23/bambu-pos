// src/components/loans/GlassControl.jsx - CORREGIDO CON TU LÓGICA
import React from 'react';
import { RefreshCw, CheckCircle, Clock, PlusCircle, Beer } from 'lucide-react';
import { LoanCard } from './LoanCard';
import { formatDate } from '../../utils/formatters';

export function GlassControl({ loans = [], onAdd, onReturn }) {
  // Asegurar que loans es un array
  const safeLoans = loans || [];
  
  // Filtrar préstamos pendientes (no devueltos)
  const pendingLoans = safeLoans.filter(l => l?.status === 'pending');
  const returnedLoans = safeLoans.filter(l => l?.status === 'returned');
  
  // Total de botellas prestadas actualmente
  const totalBottles = pendingLoans.reduce((sum, l) => sum + (Number(l?.quantity) || 0), 0);

  return (
    <div className="space-y-6 animate-in fade-in pb-10">
      {/* Header con título y botón de nuevo préstamo */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-500/10 rounded-xl">
            <RefreshCw size={20} className="text-blue-400" />
          </div>
          <h2 className="text-lg font-black uppercase tracking-tighter bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Control de Envases
          </h2>
        </div>
        
        <button
          onClick={onAdd}
          className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all"
        >
          <PlusCircle size={16} />
          Nuevo Préstamo
        </button>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-500/10 to-transparent rounded-2xl p-5 border border-blue-500/20">
          <p className="text-3xl font-black text-blue-400 font-mono">
            {pendingLoans.length}
          </p>
          <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mt-2">
            Clientes con préstamos
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-500/10 to-transparent rounded-2xl p-5 border border-emerald-500/20">
          <p className="text-3xl font-black text-emerald-400 font-mono">
            {totalBottles}
          </p>
          <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mt-2">
            Botellas prestadas
          </p>
        </div>
      </div>

      {/* Lista de préstamos activos (pendientes) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Clock size={12} />
            Préstamos Activos ({pendingLoans.length})
          </h3>
        </div>

        {pendingLoans.length > 0 ? (
          pendingLoans.map(loan => (
            <LoanCard
              key={loan.id}
              loan={loan}
              onReturn={() => onReturn(loan.id)}
            />
          ))
        ) : (
          <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Beer size={24} className="text-slate-600" />
            </div>
            <p className="text-sm text-slate-600 font-bold uppercase">
              No hay préstamos activos
            </p>
            <p className="text-[10px] text-slate-700 mt-2 uppercase">
              Los préstamos de botellas aparecerán aquí
            </p>
          </div>
        )}
      </div>

      {/* Historial de devoluciones recientes */}
      {returnedLoans.length > 0 && (
        <div className="mt-8 pt-4 border-t border-white/5">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
            <CheckCircle size={12} />
            Devoluciones Recientes
          </h3>
          <div className="space-y-2">
            {returnedLoans.slice(0, 5).map(loan => (
              <div key={loan.id} className="bg-slate-900/50 p-3 rounded-xl">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs uppercase text-slate-400">
                    {loan.customerName || 'Cliente'}
                  </span>
                  <span className="text-[10px] text-slate-600">
                    {formatDate(loan.returnedAt || loan.date)}
                  </span>
                </div>
                <p className="text-[9px] text-slate-500 mt-1">
                  {loan.quantity || 0} botellas devueltas
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}