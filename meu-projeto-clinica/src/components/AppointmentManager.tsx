import React, { useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, Modality } from '../domain/Appointment';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { formatDateTime } from '../utils/formatters';
import { Plus, X, Save, Clock, CheckCircle, PlayCircle, XCircle, AlertTriangle } from 'lucide-react';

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
      case 'Agendada': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
      case 'Confirmada': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300';
      case 'Em Atendimento': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300';
      case 'Concluida': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
      case 'Cancelada': return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-4">
      {toast && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg text-white z-50 ${toast.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`}>
          {toast.message}
        </div>
      )}

      {!showForm ? (
        <>
          <div className="flex justify-end bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Agendamento</span>
            </button>
          </div>

          <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Data/Hora</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Paciente</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Profissional</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Modalidade</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Status</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(app => (
                  <tr key={app.id} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                      {formatDateTime(app.dateTime)}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{app.patient.name}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Dr(a). {app.psychologist.name}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{app.modality}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex justify-end space-x-1">
                      {app.status === 'Agendada' && (
                        <>
                          <button onClick={() => handleStatusChange(app.id, 'Confirmada')} className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded" title="Confirmar">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleStatusChange(app.id, 'Em Atendimento')} className="p-1.5 text-purple-600 hover:bg-purple-50 rounded" title="Iniciar">
                            <PlayCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleStatusChange(app.id, 'Cancelada')} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Cancelar">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {app.status === 'Confirmada' && (
                        <>
                          <button onClick={() => handleStatusChange(app.id, 'Em Atendimento')} className="p-1.5 text-purple-600 hover:bg-purple-50 rounded" title="Iniciar">
                            <PlayCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleStatusChange(app.id, 'Cancelada')} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Cancelar">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {app.status === 'Em Atendimento' && (
                        <button onClick={() => handleStatusChange(app.id, 'Concluida')} className="flex items-center space-x-1 px-2 py-1 text-emerald-600 hover:bg-emerald-50 rounded text-xs" title="Concluir">
                          <CheckCircle className="w-4 h-4" /> <span>Concluir</span>
                        </button>
                      )}
                      {(app.status === 'Concluida' || app.status === 'Cancelada') && (
                        <span className="text-xs text-slate-400 italic">Fechada</span>
                      )}
                    </td>
                  </tr>
                ))}
                {appointments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">Nenhum agendamento encontrado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold">Novo Agendamento</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Paciente</label>
                <select required value={formData.patientId} onChange={e => setFormData({...formData, patientId: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500">
                  <option value="">Selecione...</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Psicólogo</label>
                <select required value={formData.psychologistId} onChange={e => setFormData({...formData, psychologistId: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500">
                  <option value="">Selecione...</option>
                  {psychologists.map(p => <option key={p.id} value={p.id}>Dr(a). {p.name} ({p.approach})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Data e Hora</label>
                <input required type="datetime-local" value={formData.dateTime} onChange={e => setFormData({...formData, dateTime: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Modalidade</label>
                <select required value={formData.modality} onChange={e => setFormData({...formData, modality: e.target.value as Modality})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500">
                  <option value="Presencial">Presencial</option>
                  <option value="Remoto">Remoto</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Observações Iniciais</label>
                <textarea value={formData.initialNotes} onChange={e => setFormData({...formData, initialNotes: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500 h-20" placeholder="Motivo do agendamento, encaminhamento, etc." />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={resetForm} className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">Cancelar</button>
              <button type="submit" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded">
                <Save className="w-4 h-4" />
                <span>Agendar Sessão</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Conclusão / Cancelamento */}
      {statusModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className={`p-4 text-white flex justify-between items-center ${statusModal.action === 'Concluida' ? 'bg-emerald-600' : 'bg-red-600'}`}>
              <h3 className="font-bold flex items-center space-x-2">
                {statusModal.action === 'Concluida' ? <CheckCircle className="w-5 h-5"/> : <AlertTriangle className="w-5 h-5"/>}
                <span>{statusModal.action === 'Concluida' ? 'Evolução Clínica' : 'Motivo do Cancelamento'}</span>
              </h3>
              <button onClick={() => setStatusModal(null)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {statusModal.action === 'Concluida' ? 'Notas da Sessão (obrigatório para prontuário)' : 'Motivo (opcional)'}
                </label>
                <textarea 
                  required={statusModal.action === 'Concluida'}
                  value={statusModal.action === 'Concluida' ? evolutionNotes : cancelReason} 
                  onChange={e => statusModal.action === 'Concluida' ? setEvolutionNotes(e.target.value) : setCancelReason(e.target.value)}
                  className="w-full p-3 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500 h-32" 
                  placeholder={statusModal.action === 'Concluida' ? 'Descreva as intervenções, comportamento do paciente, etc...' : 'Por que a sessão foi cancelada?'}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setStatusModal(null)} className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded">Cancelar</button>
                <button type="submit" className={`px-4 py-2 text-white rounded ${statusModal.action === 'Concluida' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'}`}>
                  Confirmar Ação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
