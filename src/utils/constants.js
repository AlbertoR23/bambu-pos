// Catálogo inicial con mejor organización
export const INITIAL_CATALOG = [
    // Nacional
    { id: 'p1', name: 'Polar Pilsen', type: 'Botella', price: 1.00, category: 'Nacional', icon: 'Beer', color: 'amber' },
    { id: 'p2', name: 'Polar Light', type: 'Botella', price: 1.00, category: 'Nacional', icon: 'Beer', color: 'sky' },
    { id: 'p3', name: 'Polar Pilsen', type: 'Lata', price: 1.20, category: 'Nacional', icon: 'Beer', color: 'amber' },
    { id: 'p4', name: 'Polar Light', type: 'Lata', price: 1.20, category: 'Nacional', icon: 'Beer', color: 'sky' },
    // Premium
    { id: 'p5', name: 'Solera Verde', type: 'Botella', price: 1.50, category: 'Premium', icon: 'Beer', color: 'emerald' },
    { id: 'p6', name: 'Solera Verde', type: 'Lata', price: 1.80, category: 'Premium', icon: 'Beer', color: 'emerald' },
    { id: 'p7', name: 'Solera Azul', type: 'Botella', price: 1.50, category: 'Premium', icon: 'Beer', color: 'blue' },
    { id: 'p8', name: 'Solera Azul', type: 'Lata', price: 1.80, category: 'Premium', icon: 'Beer', color: 'blue' },
    // Varios
    { id: 'p9', name: 'Cigarros', type: '20s', price: 5.00, category: 'Varios', icon: 'Cigarette', color: 'red' },
    { id: 'p10', name: 'Hielo', type: 'Bolsa', price: 2.00, category: 'Varios', icon: 'Snowflake', color: 'slate' },
  ];
  
  export const COLORS = {
    amber: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/20' },
    sky: { bg: 'bg-sky-500/20', text: 'text-sky-400', border: 'border-sky-500/20' },
    emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/20' },
    red: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/20' },
    slate: { bg: 'bg-slate-500/20', text: 'text-slate-400', border: 'border-slate-500/20' },
  };
  
  export const TABS = {
    ACTIVE: 'active',
    GLASS: 'glass',
    HISTORY: 'history',
    SETTINGS: 'settings',
  };
  
  export const STORAGE_KEYS = {
    BAMBU_DATA: 'bambu_pos_data',
  };