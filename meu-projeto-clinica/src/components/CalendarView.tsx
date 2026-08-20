import React from 'react';
import { Appointment } from '../domain/Appointment';
import { formatDateTime } from '../utils/formatters';

interface CalendarViewProps {
  appointments: Appointment[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ appointments }) => {
  const hours = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const days = ['Segunda-feira', 'Terca-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Grade Visual da Agenda Clinica</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Visualizacao de ocupacao semanal por horarios e salas de atendimento.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400 text-sm">Horario</th>
              {days.map(d => (
                <th key={d} className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300 text-sm">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map(hour => (
              <tr key={hour} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">{hour}</td>
                {days.map(day => (
                  <td key={day} className="py-3 px-4 min-w-[150px]">
                    <div className="p-2 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-600 text-center">
                      Disponivel
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
