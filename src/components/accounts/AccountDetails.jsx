import React from 'react';
import { ChevronRight, Trash2, Plus, ShoppingBag, XCircle } from 'lucide-react';
import { ProductGrid } from '../products/ProductGrid';
import { formatCurrency, formatTime } from '../../utils/formatters';

export function AccountDetails({ 
  account, 
  products, 
  bcvRate, 
  onClose, 
  onUpdateItem, 
  onBack,
  onDeleteAccount
}) {
  if (!account) return null;

  const totalBs = (account.total || 0) * (bcvRate || 60);

  const handleDeleteAccount = () => {
    if (window.confirm(`¿Eliminar cuenta de ${account.customerName}?`)) {
      onDeleteAccount(account.id);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#0a0a0a] to-black z-50 flex flex-col animate-slide-in-right">
      {/* Header */}
      <header className="px-4 py-4 bg-[#111]/95 backdrop-blur-lg border-b border-white/5">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-800 rounded-xl transition-colors"
          >
            <ChevronRight size={24} className="rotate-180 text-slate-400" />
          </button>
          
          <div className="text-center">
            <h2 className="text-lg font-black uppercase tracking-tight text-white">
              {account.customerName || 'SIN NOMBRE'}
            </h2>
            <p className="text-[10px] font-mono text-slate-600 mt-1">
              Abierta {account.createdAt ? formatTime(account.createdAt) : ''}
            </p>
          </div>
          
          {/* Botón de eliminar cuenta - solo visible si no tiene productos */}
          {(!account.items || account.items.length === 0) && (
            <button
              onClick={handleDeleteAccount}
              className="p-2 hover:bg-red-500/20 rounded-xl transition-colors group"
              title="Eliminar cuenta"
            >
              <XCircle size={24} className="text-red-400/70 group-hover:text-red-400" />
            </button>
          )}
          
          {/* Espacio vacío si tiene productos */}
          {account.items && account.items.length > 0 && (
            <div className="w-10" />
          )}
        </div>
      </header>

      {/* Resumen de cuenta */}
      <div className="px-4 py-3 bg-gradient-to-r from-emerald-500/10 to-transparent border-b border-white/5">
        <div className="flex justify-between items-center">
          <span className="text-xs uppercase tracking-wider text-slate-400">
            Total a pagar
          </span>
          <div className="text-right">
            <span className="text-2xl font-black text-emerald-400 font-mono">
              {formatCurrency(account.total || 0, 'USD')}
            </span>
            <p className="text-[10px] font-mono text-slate-600">
              Bs {formatCurrency(totalBs, 'VES')}
            </p>
          </div>
        </div>
      </div>

      {/* Lista de productos en la cuenta */}
      <div className="flex-1 overflow-y-auto pb-4">
        <div className="p-4 space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <ShoppingBag size={14} />
            Productos ({account.items?.length || 0})
          </h3>
          
          {account.items && account.items.length > 0 ? (
            account.items.map((item) => (
              <div key={item.id} className="bg-[#161616] rounded-2xl p-4 border border-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Controles de cantidad */}
                    <div className="flex flex-col items-center gap-1">
                      <button
                        onClick={() => onUpdateItem(item, 1)}
                        className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-emerald-900/50 text-emerald-400 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                      <span className="font-black text-base w-8 text-center text-white">
                        {item.qty || 0}
                      </span>
                      <button
                        onClick={() => onUpdateItem(item, -1)}
                        className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-red-900/50 text-red-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    
                    {/* Información del producto */}
                    <div>
                      <p className="font-bold text-white uppercase text-sm">
                        {item.name || 'Producto'}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                        {item.type || ''} • ${(item.price || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  
                  {/* Precio total del producto */}
                  <div className="text-right">
                    <p className="font-mono font-bold text-emerald-400 text-lg">
                      {formatCurrency((item.price || 0) * (item.qty || 0), 'USD')}
                    </p>
                    <p className="text-[8px] font-mono text-slate-600">
                      Bs {formatCurrency((item.price || 0) * (item.qty || 0) * bcvRate, 'VES')}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
              <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={24} className="text-slate-600" />
              </div>
              <p className="text-slate-600 text-sm font-bold uppercase tracking-widest">
                Sin productos
              </p>
              <p className="text-[10px] text-slate-700 mt-2 uppercase">
                Agrega productos del catálogo
              </p>
            </div>
          )}
        </div>

        {/* Catálogo de productos */}
        <div className="p-4 bg-black/20">
          <h3 className="text-sm font-black uppercase tracking-tight mb-4 text-white flex items-center gap-2">
            <div className="w-1 h-5 bg-emerald-500 rounded-full" />
            Catálogo de Productos
          </h3>
          <ProductGrid
            products={products || []}
            onProductClick={(product) => onUpdateItem(product, 1)}
          />
        </div>
      </div>

      {/* Botón de cierre de cuenta */}
      <div className="p-4 bg-gradient-to-t from-black via-black/95 to-transparent pt-6">
        <button
          disabled={!account.items || account.items.length === 0}
          onClick={() => onClose(account.id)}
          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white p-5 rounded-2xl font-black text-xl flex justify-between items-center shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-90">
              Cerrar Cuenta
            </span>
            <span className="text-xs font-mono opacity-80">
              Bs {formatCurrency(totalBs, 'VES')}
            </span>
          </div>
          <span className="font-mono text-3xl tracking-tighter">
            {formatCurrency(account.total || 0, 'USD')}
          </span>
        </button>
      </div>
    </div>
  );
}