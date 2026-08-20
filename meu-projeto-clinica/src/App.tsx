import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CalendarView } from './components/CalendarView';
import { PatientManager } from './components/PatientManager';
import { PsychologistManager } from './components/PsychologistManager';
import { AppointmentManager } from './components/AppointmentManager';
import { StorageService } from './services/storageService';
import { ClinicManager } from './domain/ClinicManager';

function App() {
  const [activeTab, setActiveTab] = useState<'patients' | 'psychologists' | 'appointments' | 'calendar'>('patients');
  const [isDark, setIsDark] = useState(false);
  const [clinic, setClinic] = useState<ClinicManager>(new ClinicManager());

  useEffect(() => {
    // Carregar dados via reidratacao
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

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors ${isDark ? 'dark' : ''}`}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isDark={isDark} 
        setIsDark={setIsDark} 
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'patients' && (
          <div className="text-slate-800 dark:text-slate-200">
            <h2 className="text-2xl font-bold mb-4">Gerenciamento de Pacientes</h2>
            <PatientManager clinic={clinic} onDataChange={() => setClinic(StorageService.loadClinic())} />
          </div>
        )}

        {activeTab === 'psychologists' && (
          <div className="text-slate-800 dark:text-slate-200">
            <h2 className="text-2xl font-bold mb-4">Gerenciamento de Psicólogos</h2>
            <PsychologistManager clinic={clinic} onDataChange={() => setClinic(StorageService.loadClinic())} />
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="text-slate-800 dark:text-slate-200">
            <h2 className="text-2xl font-bold mb-4">Gerenciamento de Sessões</h2>
            <AppointmentManager clinic={clinic} onDataChange={() => setClinic(StorageService.loadClinic())} />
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
