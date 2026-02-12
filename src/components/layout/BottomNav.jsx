import React from 'react';
import { User, RefreshCw, History, Settings } from 'lucide-react';
import { TABS } from '../../utils/constants';

export function BottomNav({ activeTab, onTabChange }) {
  const navItems = [
    { id: TABS.ACTIVE, icon: User, label: 'Clientes', color: 'emerald' },
    { id: TABS.GLASS, icon: RefreshCw, label: 'Vidrio', color: 'blue' },
    { id: TABS.HISTORY, icon: History, label: 'Reporte', color: 'purple' },
    { id: TABS.SETTINGS, icon: Settings, label: 'Ajustes', color: 'slate' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-emerald-900/20 flex justify-around items-center px-2 py-2 pb-6 z-40">
      {navItems.map(({ id, icon: Icon, label, color }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center gap-1 p-2 flex-1 transition-all relative group`}
          >
            <div className={`
              p-2 rounded-xl transition-all duration-300
              ${isActive 
                ? `bg-${color}-500/20 text-${color}-400 -translate-y-1 shadow-lg` 
                : 'text-slate-600 hover:text-slate-400'
              }
            `}>
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`
              text-[8px] font-black uppercase tracking-widest transition-all
              ${isActive ? `text-${color}-400 opacity-100` : 'text-slate-600 opacity-60'}
            `}>
              {label}
            </span>
            {isActive && (
              <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-${color}-400 rounded-full`} />
            )}
          </button>
        );
      })}
    </nav>
  );
}