import React from 'react';
import { LayoutDashboard, Users, UserCheck, Calendar, Sun, Moon, FileText } from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'patients' | 'psychologists' | 'appointments' | 'calendar';
  setActiveTab: (tab: 'dashboard' | 'patients' | 'psychologists' | 'appointments' | 'calendar') => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isDark, setIsDark }) => {
  const tabs = [
    { id: 'dashboard' as const, label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'patients' as const, label: 'Pacientes', icon: Users },
    { id: 'psychologists' as const, label: 'Psicólogos', icon: UserCheck },
    { id: 'appointments' as const, label: 'Sessões', icon: FileText },
    { id: 'calendar' as const, label: 'Grade Semanal', icon: Calendar },
  ];

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo & Marca */}
        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center space-x-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/25 group-hover:scale-105 transition-transform">
            Ψ
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">PsicoClin</h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Gestão Clínica Terapêutica</p>
          </div>
        </div>

        {/* Links de Navegação */}
        <nav className="flex items-center p-1 bg-slate-100/70 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Ações / Modo Dark */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all"
            title="Alternar Tema Escuro/Claro"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
