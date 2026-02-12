import React, { useState } from 'react';
import { Edit3, Search } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { Modal } from '../layout/Modal';
import { formatCurrency } from '../../utils/formatters';

export function ProductSettings({ products, onEdit }) {
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newPrice, setNewPrice] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.type.toLowerCase().includes(search.toLowerCase())
  );

  const handleEditClick = (product) => {
    setSelectedProduct(product);
    setNewPrice(product.price.toString());
  };

  const handleSavePrice = () => {
    if (selectedProduct && newPrice) {
      onEdit(selectedProduct.id, newPrice);
      setSelectedProduct(null);
      setNewPrice('');
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-slate-500/10 rounded-xl">
          <Edit3 size={20} className="text-slate-400" />
        </div>
        <h2 className="text-lg font-black uppercase tracking-tighter text-slate-400">
          Ajustar Precios
        </h2>
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-600" />
        <input
          type="text"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none transition-colors"
        />
      </div>

      {/* Grid de productos */}
      <div className="space-y-2">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            onClick={() => handleEditClick(product)}
            className="bg-[#161616] hover:bg-[#1e1e1e] rounded-xl p-4 flex items-center justify-between cursor-pointer transition-colors border border-white/5 hover:border-emerald-500/30"
          >
            <div className="flex items-center gap-3">
              <ProductCard product={product} variant="compact" />
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-emerald-400 text-lg">
                {formatCurrency(product.price, 'USD')}
              </span>
              <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20">
                <Edit3 size={14} className="text-slate-500 group-hover:text-emerald-400" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de edición de precio */}
      <Modal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        title="Actualizar Precio"
      >
        {selectedProduct && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-black text-white uppercase">
                {selectedProduct.name}
              </h3>
              <p className="text-sm text-slate-500 uppercase tracking-wider mt-1">
                {selectedProduct.type}
              </p>
            </div>

            <div className="bg-black/30 rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-emerald-500">$</span>
                <input
                  autoFocus
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  step="0.10"
                  className="bg-transparent text-5xl font-black w-36 text-center outline-none text-white font-mono"
                />
              </div>
              <p className="text-center text-slate-600 text-xs mt-2 uppercase tracking-wider">
                Precio actual: {formatCurrency(selectedProduct.price, 'USD')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedProduct(null)}
                className="py-4 px-6 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-sm uppercase tracking-wider transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSavePrice}
                className="py-4 px-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-xl font-bold text-sm uppercase tracking-wider text-white shadow-lg shadow-emerald-500/30 transition-all"
              >
                Guardar
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-white/5 text-center">
        <p className="text-[9px] text-slate-700 uppercase tracking-[0.2em] font-bold">
          Bambú POS • Sistema de Gestión
        </p>
        <p className="text-[8px] text-slate-800 mt-2">
          Versión 2.0 • Hecho por Datave
        </p>
      </div>
    </div>
  );
}