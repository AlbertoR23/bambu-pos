import React from 'react';

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0c0c0c] to-black text-slate-100 flex flex-col max-w-md mx-auto font-sans relative overflow-hidden border-x border-emerald-900/20 shadow-2xl">
      {/* Efectos de fondo */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,166,81,0.03),transparent_50%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,166,81,0.02),transparent_50%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,166,81,0.01),transparent_70%)] pointer-events-none" />
      
      {/* Patrón de grid */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 166, 81, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 166, 81, 0.1) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Contenido principal */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {children}
      </div>

      {/* Efecto de borde inferior */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-12 bg-gradient-to-t from-black via-black to-transparent pointer-events-none z-20" />
    </div>
  );
}