import React from 'react';
import { ClinicManager } from '../domain/ClinicManager';
import { Users, UserCheck, Calendar, CheckCircle2, Clock, Activity, ArrowUpRight, TrendingUp } from 'lucide-react';
import { formatDateTime } from '../utils/formatters';

interface DashboardProps {
  clinic: ClinicManager;
  onNavigate: (tab: 'dashboard' | 'patients' | 'psychologists' | 'appointments' | 'calendar') => void;
}

export const DashboardView: React.FC<DashboardProps> = ({ clinic, onNavigate }) => {
  const patients = clinic.getPatients();
  const psychologists = clinic.getPsychologists();
  const appointments = clinic.getAppointments();

  const activePatientsCount = patients.length;
  const activePsychologistsCount = psychologists.length;

  const today = new Date().toDateString();
  const todayAppointments = appointments.filter(
    (app) => new Date(app.dateTime).toDateString() === today
  );

  const completedCount = appointments.filter((app) => app.status === 'Concluida').length;
  const pendingCount = appointments.filter((app) => app.status === 'Agendada' || app.status === 'Confirmada').length;
  const totalCompletedRate = appointments.length > 0
    ? Math.round((completedCount / appointments.length) * 100)
    : 100;

  const approachDistribution = psychologists.reduce((acc: Record<string, number>, psy) => {
    acc[psy.approach] = (acc[psy.approach] || 0) + 1;
    return acc;
  }, {});

  const upcomingAppointments = appointments
    .filter((a) => a.status !== 'Cancelada' && a.status !== 'Concluida')
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner de Boas-Vindas Moderno */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 p-8 sm:p-10 text-white shadow-xl shadow-emerald-950/20">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold tracking-wide uppercase mb-4 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Visão Geral em Tempo Real
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Painel Clínico PsicoClin
          </h1>
          <p className="mt-2 text-emerald-100/90 text-sm sm:text-base leading-relaxed">
            Bem-vindo ao ecossistema de gestão terapêutica. Acompanhe atendimentos, métricas de adesão e distribuição clínica com total sigilo e agilidade.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('appointments')}
              className="px-4 py-2.5 rounded-xl bg-white text-emerald-900 font-semibold text-sm shadow-md hover:bg-emerald-50 transition-all flex items-center gap-2"
            >
              <span>Agendar Sessão</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('calendar')}
              className="px-4 py-2.5 rounded-xl bg-emerald-600/50 hover:bg-emerald-600/70 text-white font-medium text-sm backdrop-blur-md border border-white/10 transition-all"
            >
              Ver Grade Semanal
            </button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10 pointer-events-none text-9xl font-serif font-black select-none">
          Ψ
        </div>
      </div>

      {/* Grid de Estatísticas / KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          onClick={() => onNavigate('patients')}
          className="group cursor-pointer bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg">
              Ativos
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pacientes</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white">{activePatientsCount}</h3>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">prontuários</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('psychologists')}
          className="group cursor-pointer bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <UserCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg">
              Corpo Clínico
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Psicólogos</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white">{activePsychologistsCount}</h3>
            <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">profissionais</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('appointments')}
          className="group cursor-pointer bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 rounded-lg">
              Hoje
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sessões Hoje</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white">{todayAppointments.length}</h3>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">{pendingCount} pendentes</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold px-2 py-1 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 rounded-lg flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {totalCompletedRate}%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Taxa de Conclusão</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white">{completedCount}</h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">sessões concluídas</span>
          </div>
        </div>
      </div>

      {/* Seção Central: Próximas Sessões e Distribuição Clínica */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Próximos Atendimentos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Consultas prioritárias na fila clínica</p>
              </div>
              <button
                onClick={() => onNavigate('appointments')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                Ver todas ({appointments.length})
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {upcomingAppointments.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                      {app.patient.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{app.patient.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Dr(a). {app.psychologist.name} • <span className="text-emerald-600 dark:text-emerald-400 font-medium">{app.modality}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {formatDateTime(app.dateTime)}
                    </div>
                    <span className="inline-block mt-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}

              {upcomingAppointments.length === 0 && (
                <div className="py-10 text-center text-slate-400 dark:text-slate-500 text-sm">
                  Nenhuma sessão pendente no momento.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Linhas Teóricas</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              Especialidades atendidas pelos psicólogos da clínica
            </p>

            <div className="space-y-4">
              {Object.entries(approachDistribution).map(([approach, count]) => {
                const pct = activePsychologistsCount > 0 ? Math.round((count / activePsychologistsCount) * 100) : 0;
                return (
                  <div key={approach} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span>{approach}</span>
                      <span className="text-slate-500">{count} prof. ({pct}%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500" 
                        style={{ width: `${pct}%` }} 
                      />
                    </div>
                  </div>
                );
              })}

              {Object.keys(approachDistribution).length === 0 && (
                <div className="py-8 text-center text-slate-400 text-sm">
                  Nenhum psicólogo ativo para categorização.
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 text-center">
            Conforme diretrizes éticas do CFP (Conselho Federal de Psicologia)
          </div>
        </div>
      </div>
    </div>
  );
};
