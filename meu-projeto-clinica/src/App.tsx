import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { CalendarView } from './components/CalendarView';
import { PatientManager } from './components/PatientManager';
import { PsychologistManager } from './components/PsychologistManager';
import { AppointmentManager } from './components/AppointmentManager';
import { StorageService } from './services/storageService';
import { ClinicManager } from './domain/ClinicManager';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'patients' | 'psychologists' | 'appointments' | 'calendar'>('dashboard');
  const [isDark, setIsDark] = useState(false);
  const [clinic, setClinic] = useState<ClinicManager>(new ClinicManager());

  useEffect(() => {
    const loadedClinic = StorageService.loadClinic();
    setClinic(loadedClinic);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const refreshData = () => {
    setClinic(StorageService.loadClinic());
  };

  return (
    <div className={`min-h-screen bg-slate-50/70 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors ${isDark ? 'dark' : ''}`}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isDark={isDark} 
        setIsDark={setIsDark} 
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'dashboard' && (
          <DashboardView clinic={clinic} onNavigate={setActiveTab} />
        )}

        {activeTab === 'patients' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Gerenciamento de Pacientes</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Controle de cadastros, dados clínicos e acesso ao histórico do prontuário eletrônico.</p>
              </div>
            </div>
            <PatientManager clinic={clinic} onDataChange={refreshData} />
          </div>
        )}

        {activeTab === 'psychologists' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Corpo Clínico & Especialistas</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Cadastro de psicólogos, registros no CRP e linhas de intervenção terapêutica.</p>
              </div>
            </div>
            <PsychologistManager clinic={clinic} onDataChange={refreshData} />
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Gestão e Evolução de Sessões</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Agendamento inteligente com validação anti-conflito de horários e registro de prontuário.</p>
              </div>
            </div>
            <AppointmentManager clinic={clinic} onDataChange={refreshData} />
          </div>
        )}

        {activeTab === 'calendar' && (
          <CalendarView appointments={clinic.getAppointments()} />
        )}
      </main>
    </div>
  );
}

export default App;
