import React, { useState, useEffect } from 'react';
import { Psychologist, TheoreticalApproach } from '../domain/Psychologist';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { isValidCRP } from '../utils/validators';
import { maskPhone } from '../utils/formatters';
import { Plus, Edit2, Trash2, X, Save, UserCheck } from 'lucide-react';

interface PsychologistManagerProps {
  clinic: ClinicManager;
  onDataChange: () => void;
}

export const PsychologistManager: React.FC<PsychologistManagerProps> = ({ clinic, onDataChange }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', crp: '', approach: 'TCC' as TheoreticalApproach
  });

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', crp: '', approach: 'TCC' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (psy: Psychologist) => {
    setFormData({
      name: psy.name, email: psy.email, phone: psy.phone,
      crp: psy.crp, approach: psy.approach
    });
    setEditingId(psy.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja desativar este profissional?')) {
      clinic.deletePsychologist(id);
      StorageService.saveClinic(clinic);
      onDataChange();
      setToast({ message: 'Profissional removido com sucesso!', type: 'success' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidCRP(formData.crp)) {
      setToast({ message: 'CRP Invalido! Formato esperado: 00/00000', type: 'error' });
      return;
    }

    try {
      if (editingId) {
        clinic.updatePsychologist(editingId, formData);
        setToast({ message: 'Profissional atualizado com sucesso!', type: 'success' });
      } else {
        const newPsy = new Psychologist(
          crypto.randomUUID(), formData.name, formData.email, formData.phone,
          formData.crp, formData.approach
        );
        clinic.addPsychologist(newPsy);
        setToast({ message: 'Profissional cadastrado com sucesso!', type: 'success' });
      }
      StorageService.saveClinic(clinic);
      onDataChange();
      resetForm();
    } catch (error: any) {
      setToast({ message: error.message || 'Erro ao salvar psicologo', type: 'error' });
    }
  };

  const psychologists = clinic.getPsychologists();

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
              <span>Novo Psicólogo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {psychologists.map(psy => (
              <div key={psy.id} className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border-l-4 border-emerald-500 p-5 flex flex-col h-full border-t border-r border-b border-slate-200 dark:border-slate-800">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full">
                      <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 leading-tight">Dr(a). {psy.name}</h4>
                      <span className="text-xs text-slate-500">CRP: {psy.crp}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                  <p><strong>Abordagem:</strong> <span className="inline-block bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded text-xs ml-1">{psy.approach}</span></p>
                  <p><strong>E-mail:</strong> {psy.email}</p>
                  <p><strong>Telefone:</strong> {psy.phone}</p>
                </div>
                
                <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800 mt-auto">
                  <button onClick={() => handleEdit(psy)} className="flex items-center space-x-1 px-3 py-1.5 text-amber-600 bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/20 dark:hover:bg-amber-900/40 rounded text-xs transition">
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button onClick={() => handleDelete(psy.id)} className="flex items-center space-x-1 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded text-xs transition">
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Excluir</span>
                  </button>
                </div>
              </div>
            ))}
            {psychologists.length === 0 && (
              <div className="col-span-full py-12 text-center text-slate-500 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                Nenhum psicólogo cadastrado.
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold">{editingId ? 'Editar Psicólogo' : 'Novo Psicólogo'}</h3>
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
                <label className="block text-sm font-medium mb-1">Telefone</label>
                <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: maskPhone(e.target.value)})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">CRP</label>
                <input required type="text" placeholder="06/123456" value={formData.crp} onChange={e => setFormData({...formData, crp: e.target.value})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Abordagem Teórica</label>
                <select value={formData.approach} onChange={e => setFormData({...formData, approach: e.target.value as TheoreticalApproach})} className="w-full p-2 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 focus:ring-2 focus:ring-emerald-500">
                  <option value="TCC">TCC (Terapia Cognitivo-Comportamental)</option>
                  <option value="Psicanalise">Psicanálise</option>
                  <option value="Humanista">Humanista</option>
                  <option value="Gestalt-terapia">Gestalt-terapia</option>
                </select>
              </div>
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
    </div>
  );
};
