import React, { useState, useEffect } from 'react';
import { Patient } from '../domain/Patient';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { isValidCPF } from '../utils/validators';
import { maskCPF, maskPhone } from '../utils/formatters';
import { MedicalReportModal } from './MedicalReportModal';
import { Search, Plus, Edit2, Trash2, FileText, X, Save, User, Calendar, Phone, Mail } from 'lucide-react';

interface PatientManagerProps {
  clinic: ClinicManager;
  onDataChange: () => void;
}

export const PatientManager: React.FC<PatientManagerProps> = ({ clinic, onDataChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [reportPatient, setReportPatient] = useState<Patient | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', cpf: '', birthDate: '', mainComplaint: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', cpf: '', birthDate: '', mainComplaint: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (patient: Patient) => {
    setFormData({
      name: patient.name, email: patient.email, phone: patient.phone,
      cpf: patient.cpf, birthDate: patient.birthDate, mainComplaint: patient.mainComplaint
    });
    setEditingId(patient.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja desativar este paciente?')) {
      clinic.deletePatient(id);
      StorageService.saveClinic(clinic);
      onDataChange();
      setToast({ message: 'Paciente removido com sucesso!', type: 'success' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidCPF(formData.cpf)) {
      setToast({ message: 'CPF Inválido!', type: 'error' });
      return;
    }

    try {
      if (editingId) {
        clinic.updatePatient(editingId, formData);
        setToast({ message: 'Paciente atualizado com sucesso!', type: 'success' });
      } else {
        const newPatient = new Patient(
          crypto.randomUUID(), formData.name, formData.email, formData.phone,
          formData.cpf, formData.birthDate, formData.mainComplaint
        );
        clinic.addPatient(newPatient);
        setToast({ message: 'Paciente cadastrado com sucesso!', type: 'success' });
      }
      StorageService.saveClinic(clinic);
      onDataChange();
      resetForm();
    } catch (error: any) {
      setToast({ message: error.message || 'Erro ao salvar paciente', type: 'error' });
    }
  };

  const patients = clinic.getPatients(debouncedSearch);

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-4 right-4 px-4 py-3 rounded-2xl shadow-xl text-white z-50 flex items-center gap-2 text-sm font-medium backdrop-blur-md animate-bounce ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}

      {!showForm ? (
        <>
          {/* Barra de Ações / Busca */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xs border border-slate-200/80 dark:border-slate-800">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar por nome, CPF ou e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm placeholder:text-slate-400"
              />
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md shadow-emerald-600/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Paciente</span>
            </button>
          </div>

          {/* Tabela de Pacientes Redesenhada */}
          <div className="overflow-hidden bg-white dark:bg-slate-900 rounded-3xl shadow-xs border border-slate-200/80 dark:border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Paciente</th>
                    <th className="py-4 px-4 font-semibold">Contato</th>
                    <th className="py-4 px-4 font-semibold">Documento</th>
                    <th className="py-4 px-4 font-semibold">Queixa Principal</th>
                    <th className="py-4 px-6 font-semibold text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {patients.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-sm">
                            {p.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-100">{p.name}</div>
                            <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                              <Calendar className="w-3 h-3" /> Nasc: {p.birthDate || 'N/I'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300">
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                            <Mail className="w-3 h-3" /> {p.email}
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">
                            <Phone className="w-3 h-3 text-slate-400" /> {p.phone}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">
                          {p.cpf}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300">
                        <p className="line-clamp-1 max-w-[220px] text-xs bg-slate-50 dark:bg-slate-800/50 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
                          {p.mainComplaint}
                        </p>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button 
                            onClick={() => setReportPatient(p)} 
                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition" 
                            title="Ver Prontuário"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleEdit(p)} 
                            className="p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-xl transition" 
                            title="Editar Cadastro"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(p.id)} 
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition" 
                            title="Desativar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {patients.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400">
                        Nenhum paciente localizado.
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
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {editingId ? 'Editar Dados do Paciente' : 'Novo Cadastro de Paciente'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Preencha as informações cadastrais em conformidade com o prontuário.</p>
            </div>
            <button onClick={resetForm} className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Nome Completo</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Ex: Lucas Ferreira" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">E-mail</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="exemplo@email.com" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">CPF (Somente números)</label>
                <input required type="text" value={formData.cpf} onChange={e => setFormData({...formData, cpf: maskCPF(e.target.value)})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm font-mono" placeholder="000.000.000-00" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Telefone</label>
                <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: maskPhone(e.target.value)})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="(00) 00000-0000" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Data de Nascimento</label>
                <input required type="date" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Queixa Principal / Motivo da Busca</label>
              <textarea required value={formData.mainComplaint} onChange={e => setFormData({...formData, mainComplaint: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 h-28 text-sm" placeholder="Descreva os sintomas iniciais relatados pelo paciente..." />
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button type="button" onClick={resetForm} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold transition">
                Cancelar
              </button>
              <button type="submit" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition">
                <Save className="w-4 h-4" />
                <span>Salvar Paciente</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {reportPatient && (
        <MedicalReportModal patient={reportPatient} onClose={() => setReportPatient(null)} />
      )}
    </div>
  );
};
