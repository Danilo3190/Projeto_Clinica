import React, { useState, useEffect } from 'react';
import { Patient } from '../domain/Patient';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { isValidCPF } from '../utils/validators';
import { maskCPF, maskPhone } from '../utils/formatters';
import { MedicalReportModal } from './MedicalReportModal';
import { Search, Plus, Edit2, Trash2, FileText, X, Save } from 'lucide-react';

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
      setToast({ message: 'CPF Invalido!', type: 'error' });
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
    <div className="space-y-4">
      {toast && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg text-white z-50 ${toast.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`}>
          {toast.message}
        </div>
      )}

      {!showForm ? (
        <>
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar pacientes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-emerald-500 w-64 text-sm"
              />
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Paciente</span>
            </button>
          </div>

          <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Nome</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">CPF</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Telefone</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400">Queixa</th>
                  <th className="py-3 px-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 text-slate-800 dark:text-slate-200">{p.name}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.cpf}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.phone}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400 truncate max-w-[200px]">{p.mainComplaint}</td>
                    <td className="py-3 px-4 flex justify-end space-x-2">
                      <button onClick={() => setReportPatient(p)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded" title="Prontuario">
                        <FileText className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleEdit(p)} className="p-1.5 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded" title="Editar">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded" title="Excluir">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">Nenhum paciente encontrado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold">{editingId ? 'Editar Paciente' : 'Novo Paciente'}</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nome Completo</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">E-mail</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">CPF</label>
                <input required type="text" value={formData.cpf} onChange={e => setFormData({...formData, cpf: maskCPF(e.target.value)})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Telefone</label>
                <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: maskPhone(e.target.value)})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Data de Nascimento</label>
                <input required type="date" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Queixa Principal</label>
              <textarea required value={formData.mainComplaint} onChange={e => setFormData({...formData, mainComplaint: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500 h-24" />
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={resetForm} className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">Cancelar</button>
              <button type="submit" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded">
                <Save className="w-4 h-4" />
                <span>Salvar</span>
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
