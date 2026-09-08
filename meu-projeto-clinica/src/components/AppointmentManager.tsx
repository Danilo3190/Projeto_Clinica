import React, { useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, Modality } from '../domain/Appointment';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { formatDateTime } from '../utils/formatters';
import { Plus, X, Save, Clock, CheckCircle, PlayCircle, XCircle, AlertTriangle, Calendar, User, UserCheck, Video, MapPin } from 'lucide-react';

interface AppointmentManagerProps {
  clinic: ClinicManager;
  onDataChange: () => void;
}

export const AppointmentManager: React.FC<AppointmentManagerProps> = ({ clinic, onDataChange }) => {
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  
  const [statusModal, setStatusModal] = useState<{ appointmentId: string; action: AppointmentStatus } | null>(null);
  const [evolutionNotes, setEvolutionNotes] = useState('');
  const [cancelReason, setCancelReason] = useState('');

  const [formData, setFormData] = useState({
    patientId: '', psychologistId: '', dateTime: '', modality: 'Presencial' as Modality, initialNotes: ''
  });

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const resetForm = () => {
    setFormData({ patientId: '', psychologistId: '', dateTime: '', modality: 'Presencial', initialNotes: '' });
    setShowForm(false);
  };

  const handleStatusChange = (id: string, action: AppointmentStatus) => {
    if (action === 'Concluida' || action === 'Cancelada') {
      setStatusModal({ appointmentId: id, action });
      setEvolutionNotes('');
      setCancelReason('');
    } else {
      try {
        clinic.updateAppointmentStatus(id, action);
        StorageService.saveClinic(clinic);
        onDataChange();
        setToast({ message: `Status alterado para ${action}`, type: 'success' });
      } catch (err: any) {
        setToast({ message: err.message, type: 'error' });
      }
    }
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModal) return;
    
    try {
      const notes = statusModal.action === 'Concluida' ? evolutionNotes : cancelReason;
      clinic.updateAppointmentStatus(statusModal.appointmentId, statusModal.action, notes);
      StorageService.saveClinic(clinic);
      onDataChange();
      setToast({ message: `Sessão ${statusModal.action.toLowerCase()} com sucesso!`, type: 'success' });
      setStatusModal(null);
    } catch (err: any) {
      setToast({ message: err.message, type: 'error' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.patientId || !formData.psychologistId || !formData.dateTime) {
      setToast({ message: 'Preencha os campos obrigatórios', type: 'error' });
      return;
    }

    try {
      clinic.scheduleAppointment(
        crypto.randomUUID(),
        formData.patientId,
        formData.psychologistId,
        new Date(formData.dateTime),
        formData.modality,
        formData.initialNotes
      );
      StorageService.saveClinic(clinic);
      onDataChange();
      setToast({ message: 'Sessão agendada com sucesso!', type: 'success' });
      resetForm();
    } catch (error: any) {
      setToast({ message: error.message || 'Erro ao agendar sessão', type: 'error' });
    }
  };

  const appointments = clinic.getAppointments();
  const patients = clinic.getPatients();
  const psychologists = clinic.getPsychologists();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Agendada': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Confirmada': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      case 'Em Atendimento': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case 'Concluida': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Cancelada': return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border-red-200 dark:border-red-800';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-4 right-4 px-4 py-3 rounded-2xl shadow-xl text-white z-50 flex items-center gap-2 text-sm font-medium backdrop-blur-md animate-bounce ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}

      {!showForm ? (
        <>
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xs border border-slate-200/80 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total de agendamentos no sistema: <strong className="text-slate-800 dark:text-white">{appointments.length}</strong></p>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md shadow-emerald-600/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Agendamento</span>
            </button>
          </div>

          <div className="overflow-hidden bg-white dark:bg-slate-900 rounded-3xl shadow-xs border border-slate-200/80 dark:border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Data / Horário</th>
                    <th className="py-4 px-4 font-semibold">Paciente</th>
                    <th className="py-4 px-4 font-semibold">Profissional</th>
                    <th className="py-4 px-4 font-semibold">Modalidade</th>
                    <th className="py-4 px-4 font-semibold">Status</th>
                    <th className="py-4 px-6 font-semibold text-right">Ações Rápidas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {appointments.map(app => (
                    <tr key={app.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                          <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          <span>{formatDateTime(app.dateTime)}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{app.patient.name}</div>
                        <div className="text-xs text-slate-400">CPF: {app.patient.cpf}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-slate-700 dark:text-slate-300 font-medium">Dr(a). {app.psychologist.name}</div>
                        <div className="text-xs text-slate-400">{app.psychologist.approach}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                          {app.modality === 'Remoto' ? <Video className="w-3 h-3 text-blue-500" /> : <MapPin className="w-3 h-3 text-emerald-500" />}
                          {app.modality}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          {app.status === 'Agendada' && (
                            <>
                              <button onClick={() => handleStatusChange(app.id, 'Confirmada')} className="p-2 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950/40 rounded-xl transition" title="Confirmar Presença">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleStatusChange(app.id, 'Em Atendimento')} className="p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 rounded-xl transition" title="Iniciar Consulta">
                                <PlayCircle className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleStatusChange(app.id, 'Cancelada')} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition" title="Cancelar Sessão">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          {app.status === 'Confirmada' && (
                            <>
                              <button onClick={() => handleStatusChange(app.id, 'Em Atendimento')} className="p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 rounded-xl transition" title="Iniciar Consulta">
                                <PlayCircle className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleStatusChange(app.id, 'Cancelada')} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition" title="Cancelar Sessão">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          {app.status === 'Em Atendimento' && (
                            <button onClick={() => handleStatusChange(app.id, 'Concluida')} className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition" title="Evoluir e Concluir">
                              <CheckCircle className="w-3.5 h-3.5" /> <span>Finalizar</span>
                            </button>
                          )}
                          {(app.status === 'Concluida' || app.status === 'Cancelada') && (
                            <span className="text-xs text-slate-400 italic">Encerrada</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        Nenhuma sessão cadastrada.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200/80 dark:border-slate-800 max-w-3xl mx-auto">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Novo Agendamento de Sessão</h3>
              <p className="text-xs text-slate-400 mt-0.5">O sistema valida automaticamente conflitos de 50 minutos por profissional.</p>
            </div>
            <button onClick={resetForm} className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Paciente</label>
                <select required value={formData.patientId} onChange={e => setFormData({...formData, patientId: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm">
                  <option value="">Selecione o paciente...</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} (CPF: {p.cpf})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Psicólogo(a)</label>
                <select required value={formData.psychologistId} onChange={e => setFormData({...formData, psychologistId: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm">
                  <option value="">Selecione o profissional...</option>
                  {psychologists.map(p => <option key={p.id} value={p.id}>Dr(a). {p.name} — {p.approach}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Data e Hora</label>
                <input required type="datetime-local" value={formData.dateTime} onChange={e => setFormData({...formData, dateTime: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Modalidade</label>
                <select required value={formData.modality} onChange={e => setFormData({...formData, modality: e.target.value as Modality})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm">
                  <option value="Presencial">Presencial (Consultório Clínico)</option>
                  <option value="Remoto">Remoto (Teleconsulta Segura)</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Observações Iniciais</label>
                <textarea value={formData.initialNotes} onChange={e => setFormData({...formData, initialNotes: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 h-24 text-sm" placeholder="Motivo da consulta, queixa relatada no agendamento ou observações da recepção..." />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button type="button" onClick={resetForm} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold transition">
                Cancelar
              </button>
              <button type="submit" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition">
                <Save className="w-4 h-4" />
                <span>Confirmar Agendamento</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Conclusão / Cancelamento com Estilo Moderno */}
      {statusModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden animate-fadeIn">
            <div className={`p-6 text-white flex justify-between items-center ${statusModal.action === 'Concluida' ? 'bg-emerald-600' : 'bg-red-600'}`}>
              <h3 className="font-bold flex items-center space-x-2 text-base">
                {statusModal.action === 'Concluida' ? <CheckCircle className="w-5 h-5"/> : <AlertTriangle className="w-5 h-5"/>}
                <span>{statusModal.action === 'Concluida' ? 'Evolução Clínica do Prontuário' : 'Justificativa de Cancelamento'}</span>
              </h3>
              <button onClick={() => setStatusModal(null)} className="text-white/80 hover:text-white p-1 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  {statusModal.action === 'Concluida' ? 'Notas de Evolução Psicológica (Obrigatório / Sigilo LGPD)' : 'Motivo do Cancelamento'}
                </label>
                <textarea 
                  required={statusModal.action === 'Concluida'}
                  value={statusModal.action === 'Concluida' ? evolutionNotes : cancelReason} 
                  onChange={e => statusModal.action === 'Concluida' ? setEvolutionNotes(e.target.value) : setCancelReason(e.target.value)}
                  className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 h-36 text-sm" 
                  placeholder={statusModal.action === 'Concluida' ? 'Descreva o relato do paciente, técnicas e encaminhamentos realizados nesta sessão...' : 'Informe o motivo (desistência do paciente, imprevisto de saúde, etc.)...'}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setStatusModal(null)} className="px-4 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold transition">Cancelar</button>
                <button type="submit" className={`px-5 py-2.5 text-white rounded-xl text-sm font-semibold shadow-sm transition ${statusModal.action === 'Concluida' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'}`}>
                  Confirmar Registro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
