import React, { useMemo } from 'react';
import { Calendar, DollarSign, TrendingUp, Trash2, AlertCircle } from 'lucide-react';
import { formatCurrency, formatDate, formatTime } from '../../utils/formatters';

export function ReportView({ history, bcvRate, onDeleteHistoryItem, onClearAllHistory }) {
  
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    
    const todaySales = history
      .filter(h => new Date(h.closedAt).toDateString() === today)
      .reduce((sum, h) => sum + (h.total || 0), 0);
    
    const totalSales = history.reduce((sum, h) => sum + (h.total || 0), 0);
    
    const averageTicket = history.length > 0 
      ? totalSales / history.length 
      : 0;

    return { todaySales, totalSales, averageTicket, totalOrders: history.length };
  }, [history]);

  const groupedByDate = useMemo(() => {
    return history.reduce((groups, sale) => {
      const date = formatDate(sale.closedAt);
      if (!groups[date]) {
        groups[date] = { sales: [], total: 0 };
      }
      groups[date].sales.push(sale);
      groups[date].total += sale.total || 0;
      return groups;
    }, {});
  }, [history]);

  const handleDeleteItem = (sale) => {
    if (window.confirm(`¿Eliminar venta de ${sale.customerName} por $${(sale.total || 0).toFixed(2)}?`)) {
      onDeleteHistoryItem(sale.id);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in pb-10">
      {/* Header con botón de limpiar todo */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-500/10 rounded-xl">
            <TrendingUp size={20} className="text-purple-400" />
          </div>
          <h2 className="text-lg font-black uppercase tracking-tighter bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Reporte de Ventas
          </h2>
        </div>
        
        {/* Botón limpiar todo el historial */}
        {history.length > 0 && (
          <button
            onClick={onClearAllHistory}
            className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-colors group"
            title="Limpiar todo el historial"
          >
            <AlertCircle size={18} className="text-red-400/70 group-hover:text-red-400" />
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl p-4 border border-purple-500/20">
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Hoy</p>
          <p className="text-2xl font-black text-purple-400 font-mono">
            {formatCurrency(stats.todaySales, 'USD')}
          </p>
          <p className="text-[8px] font-mono text-slate-600 mt-2">
            Bs {formatCurrency(stats.todaySales * bcvRate, 'VES')}
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-500/10 to-transparent rounded-2xl p-4 border border-emerald-500/20">
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Total</p>
          <p className="text-2xl font-black text-emerald-400 font-mono">
            {formatCurrency(stats.totalSales, 'USD')}
          </p>
          <p className="text-[8px] font-mono text-slate-600 mt-2">
            {stats.totalOrders} ventas
          </p>
        </div>
      </div>

      {/* Ticket promedio */}
      {stats.totalOrders > 0 && (
        <div className="bg-gradient-to-r from-amber-500/5 to-transparent rounded-2xl p-4 border border-amber-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign size={16} className="text-amber-400" />
              <span className="text-xs uppercase tracking-wider text-slate-400">
                Ticket Promedio
              </span>
            </div>
            <span className="font-mono font-black text-amber-400 text-lg">
              {formatCurrency(stats.averageTicket, 'USD')}
            </span>
          </div>
        </div>
      )}

      {/* Ventas por fecha */}
      <div className="space-y-4">
        {Object.entries(groupedByDate).map(([date, group]) => (
          <div key={date} className="bg-[#161616] rounded-2xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-slate-500" />
                <span className="text-xs font-black uppercase text-slate-400">
                  {date}
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-emerald-400 font-mono">
                  {formatCurrency(group.total, 'USD')}
                </p>
                <p className="text-[8px] font-mono text-slate-600">
                  Bs {formatCurrency(group.total * bcvRate, 'VES')}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {group.sales.map(sale => (
                <div key={sale.id} className="flex justify-between items-center text-xs py-2 group/item">
                  <div className="flex-1">
                    <p className="font-bold text-white uppercase">
                      {sale.customerName}
                    </p>
                    <p className="text-[9px] text-slate-600">
                      {formatTime(sale.closedAt)} • {sale.items?.length || 0} productos
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-mono font-bold text-white">
                        {formatCurrency(sale.total || 0, 'USD')}
                      </p>
                      <p className="text-[8px] font-mono text-slate-600">
                        Bs {formatCurrency((sale.total || 0) * bcvRate, 'VES')}
                      </p>
                    </div>
                    
                    {/* Botón eliminar reporte individual */}
                    <button
                      onClick={() => handleDeleteItem(sale)}
                      className="opacity-0 group-hover/item:opacity-100 p-1.5 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-all"
                      title="Eliminar reporte"
                    >
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {history.length === 0 && (
          <div className="py-16 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar size={24} className="text-slate-600" />
            </div>
            <p className="text-sm text-slate-600 font-bold uppercase">
              Sin ventas registradas
            </p>
            <p className="text-[10px] text-slate-700 mt-2 uppercase">
              Las ventas cerradas aparecerán aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
}