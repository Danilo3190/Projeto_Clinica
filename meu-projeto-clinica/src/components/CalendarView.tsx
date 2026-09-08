import React, { useState } from 'react';
import { Appointment } from '../domain/Appointment';
import { formatDateTime } from '../utils/formatters';
import { Calendar as CalendarIcon, Clock, User, UserCheck, ChevronLeft, ChevronRight, Video, MapPin } from 'lucide-react';

interface CalendarViewProps {
  appointments: Appointment[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ appointments }) => {
  const hours = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const dayNames = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];

  // Pegar data base da semana atual
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);

  const getDayDate = (dayIndex: number) => {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Domingo, 1 = Segunda...
    const mondayDistance = 1 - currentDay;
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + mondayDistance + dayIndex + currentWeekOffset * 7);
    return targetDate;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluida':
        return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300';
      case 'Confirmada':
        return 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300';
      case 'Em Atendimento':
        return 'bg-purple-500/15 border-purple-500/40 text-purple-700 dark:text-purple-300';
      case 'Cancelada':
        return 'bg-red-500/15 border-red-500/40 text-red-700 dark:text-red-300 line-through opacity-60';
      default:
        return 'bg-blue-500/15 border-blue-500/40 text-blue-700 dark:text-blue-300';
    }
  };

  const getAppointmentsForSlot = (dayDate: Date, hourStr: string) => {
    const [slotHour] = hourStr.split(':').map(Number);
    return appointments.filter((app) => {
      const appDate = new Date(app.dateTime);
      return (
        appDate.getDate() === dayDate.getDate() &&
        appDate.getMonth() === dayDate.getMonth() &&
        appDate.getFullYear() === dayDate.getFullYear() &&
        appDate.getHours() === slotHour
      );
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
      {/* Header do Calendário */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Grade Semanal da Agenda</h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Visualização dinâmica de ocupação dos consultórios e horários de atendimento.
          </p>
        </div>

        {/* Navegação de semanas */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentWeekOffset((prev) => prev - 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all"
            title="Semana Anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentWeekOffset(0)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
          >
            Hoje
          </button>
          <button
            onClick={() => setCurrentWeekOffset((prev) => prev + 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all"
            title="Próxima Semana"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid da Semana */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th className="py-3.5 px-4 font-semibold text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider w-24">
                Horário
              </th>
              {dayNames.map((d, index) => {
                const dayDate = getDayDate(index);
                const isToday = new Date().toDateString() === dayDate.toDateString();
                return (
                  <th key={d} className="py-3.5 px-4 text-xs font-semibold">
                    <div className={`p-2 rounded-xl text-center ${isToday ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20' : 'text-slate-700 dark:text-slate-300'}`}>
                      <span>{d}</span>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 font-normal mt-0.5">
                        {dayDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {hours.map((hour) => (
              <tr key={hour} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="py-4 px-4 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 align-top">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{hour}</span>
                  </div>
                </td>
                {dayNames.map((_, dayIndex) => {
                  const dayDate = getDayDate(dayIndex);
                  const apps = getAppointmentsForSlot(dayDate, hour);

                  return (
                    <td key={dayIndex} className="py-2 px-3 align-top min-w-[140px]">
                      {apps.length > 0 ? (
                        <div className="space-y-1.5">
                          {apps.map((app) => (
                            <div
                              key={app.id}
                              className={`p-2 rounded-xl border text-xs shadow-xs transition-all hover:scale-[1.02] ${getStatusColor(
                                app.status
                              )}`}
                            >
                              <div className="font-semibold flex items-center gap-1 truncate">
                                <User className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{app.patient.name}</span>
                              </div>
                              <div className="text-[11px] opacity-80 flex items-center gap-1 mt-0.5 truncate">
                                <UserCheck className="w-2.5 h-2.5 flex-shrink-0" />
                                <span className="truncate">Dr(a). {app.psychologist.name}</span>
                              </div>
                              <div className="mt-1 flex items-center justify-between text-[10px] pt-1 border-t border-current/10">
                                <span className="flex items-center gap-0.5 font-medium">
                                  {app.modality === 'Remoto' ? (
                                    <>
                                      <Video className="w-2.5 h-2.5" /> Remoto
                                    </>
                                  ) : (
                                    <>
                                      <MapPin className="w-2.5 h-2.5" /> Presencial
                                    </>
                                  )}
                                </span>
                                <span className="font-bold">{app.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-600 text-center select-none">
                          Livre
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
