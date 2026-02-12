import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { Modal } from './components/layout/Modal';
import { ActiveAccounts } from './components/accounts/ActiveAccounts';
import { AccountDetails } from './components/accounts/AccountDetails';
import { GlassControl } from './components/loans/GlassControl';
import { ReportView } from './components/history/ReportView';
import { ProductSettings } from './components/products/ProductSettings';
import { useBambuStore } from './hooks/useBambuStore';
import { TABS } from './utils/constants';

function App() {
  const {
    bcvRate,
    setBcvRate,
    products,
    accounts,
    loans,
    history,
    activeAccount,
    stats,
    setActiveAccount,
    createAccount,
    updateAccountItem,
    closeAccount,
    deleteAccount,
    updateProductPrice,
    addLoan,
    returnLoan,
    deleteHistoryItem,
    clearAllHistory,
  } = useBambuStore();

  const [activeTab, setActiveTab] = useState(TABS.ACTIVE);
  const [showRateModal, setShowRateModal] = useState(false);
  const [showNewAccountModal, setShowNewAccountModal] = useState(false);
  const [showNewLoanModal, setShowNewLoanModal] = useState(false);
  
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newLoanData, setNewLoanData] = useState({ customerName: '', quantity: 1 });

  const handleCreateAccount = () => {
    if (newCustomerName.trim()) {
      createAccount(newCustomerName);
      setNewCustomerName('');
      setShowNewAccountModal(false);
    }
  };

  const handleCreateLoan = () => {
    if (newLoanData.customerName.trim()) {
      addLoan(newLoanData.customerName, newLoanData.quantity);
      setNewLoanData({ customerName: '', quantity: 1 });
      setShowNewLoanModal(false);
    }
  };

  const handleUpdateBcvRate = (value) => {
    const rate = parseFloat(value);
    if (!isNaN(rate) && rate > 0) {
      setBcvRate(rate);
      setShowRateModal(false);
    }
  };

  const handleCloseAccount = (accountId) => {
    closeAccount(accountId);
  };

  return (
    <Layout>
      <Header 
        bcvRate={bcvRate} 
        onRateClick={() => setShowRateModal(true)} 
      />

      <main className="flex-1 overflow-y-auto p-4 pb-32 scrollbar-hide">
        {activeTab === TABS.ACTIVE && (
          <ActiveAccounts
            accounts={accounts}
            bcvRate={bcvRate}
            onSelect={setActiveAccount}
            onNew={() => setShowNewAccountModal(true)}
            onDeleteAccount={deleteAccount}
          />
        )}

        {activeTab === TABS.GLASS && (
          <GlassControl
            loans={loans}
            onAdd={() => setShowNewLoanModal(true)}
            onReturn={returnLoan}
          />
        )}

        {activeTab === TABS.HISTORY && (
          <ReportView
            history={history}
            bcvRate={bcvRate}
            onDeleteHistoryItem={deleteHistoryItem}
            onClearAllHistory={clearAllHistory}
          />
        )}

        {activeTab === TABS.SETTINGS && (
          <ProductSettings
            products={products}
            onEdit={updateProductPrice}
          />
        )}
      </main>

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {/* Modal Tasa BCV */}
      <Modal
        isOpen={showRateModal}
        onClose={() => setShowRateModal(false)}
        title="Actualizar Tasa BCV"
      >
        <div className="space-y-6">
          <div className="bg-black/30 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-emerald-500">Bs</span>
              <input
                autoFocus
                type="number"
                defaultValue={bcvRate}
                id="bcvRateInput"
                step="0.01"
                className="bg-transparent text-5xl font-black w-40 text-center outline-none text-white font-mono"
                onKeyDown={(e) => e.key === 'Enter' && handleUpdateBcvRate(e.target.value)}
              />
            </div>
            <p className="text-center text-slate-600 text-xs mt-4 uppercase tracking-wider">
              Tasa actual: Bs {bcvRate.toFixed(2)} / $1
            </p>
          </div>
          
          <button
            onClick={() => handleUpdateBcvRate(document.getElementById('bcvRateInput')?.value)}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
          >
            Guardar Cambio
          </button>
        </div>
      </Modal>

      {/* Modal Nueva Cuenta */}
      <Modal
        isOpen={showNewAccountModal}
        onClose={() => {
          setShowNewAccountModal(false);
          setNewCustomerName('');
        }}
        title="Nueva Cuenta"
      >
        <div className="space-y-6">
          <input
            autoFocus
            type="text"
            value={newCustomerName}
            onChange={(e) => setNewCustomerName(e.target.value)}
            placeholder="MESA 1 / CARLOS / CLIENTE"
            className="w-full bg-black/30 border-2 border-white/10 p-5 rounded-2xl text-lg font-black text-center uppercase outline-none focus:border-emerald-500/50 transition-colors placeholder:text-slate-700"
            onKeyDown={(e) => e.key === 'Enter' && handleCreateAccount()}
          />
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setShowNewAccountModal(false);
                setNewCustomerName('');
              }}
              className="py-4 px-6 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleCreateAccount}
              disabled={!newCustomerName.trim()}
              className="py-4 px-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-xl font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-emerald-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Crear
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal Nuevo Préstamo */}
      <Modal
        isOpen={showNewLoanModal}
        onClose={() => {
          setShowNewLoanModal(false);
          setNewLoanData({ customerName: '', quantity: 1 });
        }}
        title="Préstamo de Envases"
      >
        <div className="space-y-6">
          <input
            autoFocus
            type="text"
            value={newLoanData.customerName}
            onChange={(e) => setNewLoanData(prev => ({ ...prev, customerName: e.target.value }))}
            placeholder="NOMBRE DEL CLIENTE"
            className="w-full bg-black/30 border-2 border-white/10 p-4 rounded-xl font-bold text-center uppercase outline-none focus:border-blue-500/50 transition-colors"
          />
          
          <div className="bg-black/30 rounded-xl p-4 border border-white/10">
            <label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-2">
              Cantidad de botellas
            </label>
            <div className="flex items-center justify-between">
              <button
                onClick={() => setNewLoanData(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl font-black text-white hover:bg-slate-700 transition-colors"
              >
                -
              </button>
              <span className="text-4xl font-black text-blue-400 font-mono">
                {newLoanData.quantity}
              </span>
              <button
                onClick={() => setNewLoanData(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl font-black text-white hover:bg-slate-700 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setShowNewLoanModal(false);
                setNewLoanData({ customerName: '', quantity: 1 });
              }}
              className="py-4 px-6 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleCreateLoan}
              disabled={!newLoanData.customerName.trim()}
              className="py-4 px-6 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 rounded-xl font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Registrar
            </button>
          </div>
        </div>
      </Modal>

      {/* Vista Detalle de Cuenta */}
      {activeAccount && (
        <AccountDetails
          account={activeAccount}
          products={products}
          bcvRate={bcvRate}
          onBack={() => setActiveAccount(null)}
          onClose={handleCloseAccount}
          onUpdateItem={(product, change) => 
            updateAccountItem(activeAccount.id, product, change)
          }
          onDeleteAccount={deleteAccount}
        />
      )}
    </Layout>
  );
}

export default App;