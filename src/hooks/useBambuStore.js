import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { INITIAL_CATALOG } from '../utils/constants';

export function useBambuStore() {
  // --- ESTADO PERSISTENTE ---
  const [bcvRate, setBcvRate] = useLocalStorage('bambu_bcvRate', 60.00);
  const [products, setProducts] = useLocalStorage('bambu_products', INITIAL_CATALOG);
  const [accounts, setAccounts] = useLocalStorage('bambu_accounts', []);
  const [loans, setLoans] = useLocalStorage('bambu_loans', []);
  const [history, setHistory] = useLocalStorage('bambu_history', []);
  
  // --- ESTADO LOCAL (NO PERSISTENTE) ---
  const [activeAccount, setActiveAccount] = useState(null);

  // --- SEGURIDAD: SIEMPRE ARRAYS ---
  const safeAccounts = accounts || [];
  const safeLoans = loans || [];
  const safeHistory = history || [];

  // --- 1. LÓGICA DE CUENTAS (CLIENTES/MESAS) ---
  const createAccount = useCallback((customerName) => {
    if (!customerName?.trim()) return null;
    
    const newAccount = {
      id: crypto.randomUUID(),
      customerName: customerName.trim().toUpperCase(),
      items: [],
      total: 0,
      createdAt: new Date().toISOString(),
    };
    
    setAccounts(prev => [newAccount, ...(prev || [])]);
    setActiveAccount(newAccount);
    return newAccount;
  }, [setAccounts]);

  // --- 2. AGREGAR/QUITAR PRODUCTOS DE UNA CUENTA ---
  const updateAccountItem = useCallback((accountId, product, change) => {
    setAccounts(prev => (prev || []).map(account => {
      if (account.id !== accountId) return account;
      
      let items = [...(account.items || [])];
      const existingIndex = items.findIndex(i => i?.id === product?.id);
      
      if (existingIndex >= 0) {
        const newQty = (items[existingIndex].qty || 0) + change;
        if (newQty <= 0) {
          items.splice(existingIndex, 1);
        } else {
          items[existingIndex] = { 
            ...items[existingIndex], 
            qty: newQty,
            price: product.price 
          };
        }
      } else if (change > 0) {
        items.push({ 
          ...product, 
          qty: 1,
          price: product.price 
        });
      }
      
      const total = items.reduce((sum, i) => sum + ((i.price || 0) * (i.qty || 0)), 0);
      const updatedAccount = { ...account, items, total };
      
      if (activeAccount?.id === accountId) {
        setActiveAccount(updatedAccount);
      }
      
      return updatedAccount;
    }));
  }, [setAccounts, activeAccount]);

  // --- 3. CERRAR CUENTA Y ENVIAR A HISTORIAL ---
  const closeAccount = useCallback((accountId) => {
    const account = (accounts || []).find(a => a.id === accountId);
    if (!account) return;
    
    if (account.items?.length === 0) return;
    
    const closedAccount = {
      ...account,
      closedAt: new Date().toISOString(),
    };
    
    setHistory(prev => [closedAccount, ...(prev || [])]);
    setAccounts(prev => (prev || []).filter(a => a.id !== accountId));
    setActiveAccount(null);
  }, [accounts, setAccounts, setHistory]);

  // --- 4. ELIMINAR CUENTA ACTIVA (SIN CERRAR, SOLO BORRAR) ---
  const deleteAccount = useCallback((accountId) => {
    setAccounts(prev => (prev || []).filter(a => a.id !== accountId));
    if (activeAccount?.id === accountId) {
      setActiveAccount(null);
    }
  }, [setAccounts, activeAccount]);

  // --- 5. ACTUALIZAR PRECIO DE PRODUCTO ---
  const updateProductPrice = useCallback((productId, newPrice) => {
    const price = parseFloat(newPrice);
    if (isNaN(price) || price < 0) return;
    
    setProducts(prev => (prev || []).map(p => 
      p.id === productId ? { ...p, price } : p
    ));
  }, [setProducts]);

  // --- 6. LÓGICA DE PRÉSTAMOS DE VIDRIO ---
  const addLoan = useCallback((customerName, quantity) => {
    if (!customerName?.trim()) return;
    
    const newLoan = {
      id: crypto.randomUUID(),
      customerName: customerName.trim().toUpperCase(),
      quantity: parseInt(quantity, 10) || 1,
      status: 'pending',
      date: new Date().toISOString(),
      type: 'glass'
    };
    
    setLoans(prev => [newLoan, ...(prev || [])]);
  }, [setLoans]);

  // --- 7. DEVOLVER PRÉSTAMO DE VIDRIO ---
  const returnLoan = useCallback((loanId) => {
    setLoans(prev => (prev || []).map(loan =>
      loan.id === loanId 
        ? { 
            ...loan, 
            status: 'returned', 
            returnedAt: new Date().toISOString() 
          } 
        : loan
    ));
  }, [setLoans]);

  // --- 8. ELIMINAR REPORTE/VENTA DEL HISTORIAL ---
  const deleteHistoryItem = useCallback((historyId) => {
    setHistory(prev => (prev || []).filter(h => h.id !== historyId));
  }, [setHistory]);

  // --- 9. ELIMINAR TODOS LOS REPORTES (MANTENIMIENTO) ---
  const clearAllHistory = useCallback(() => {
    if (window.confirm('¿Eliminar TODO el historial de ventas?')) {
      setHistory([]);
    }
  }, [setHistory]);

  // --- 10. ESTADÍSTICAS PARA REPORTES ---
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    
    return {
      activeAccounts: safeAccounts.length,
      pendingLoans: safeLoans.filter(l => l?.status === 'pending').length,
      totalBottles: safeLoans
        .filter(l => l?.status === 'pending')
        .reduce((sum, l) => sum + (Number(l.quantity) || 0), 0),
      todaySales: safeHistory
        .filter(h => h?.closedAt && new Date(h.closedAt).toDateString() === today)
        .reduce((sum, h) => sum + (h.total || 0), 0),
      totalSales: safeHistory.reduce((sum, h) => sum + (h.total || 0), 0),
    };
  }, [safeAccounts, safeLoans, safeHistory]);

  return {
    // Estado
    bcvRate,
    setBcvRate,
    products: products || [],
    accounts: safeAccounts,
    loans: safeLoans,
    history: safeHistory,
    activeAccount,
    stats,
    
    // Acciones de cuentas
    setActiveAccount,
    createAccount,
    updateAccountItem,
    closeAccount,
    deleteAccount,
    updateProductPrice,
    
    // Acciones de préstamos
    addLoan,
    returnLoan,
    
    // Acciones de historial
    deleteHistoryItem,
    clearAllHistory,
  };
}