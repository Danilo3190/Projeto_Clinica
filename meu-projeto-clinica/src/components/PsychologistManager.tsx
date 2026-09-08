import React, { useState, useEffect } from 'react';
import { Psychologist, TheoreticalApproach } from '../domain/Psychologist';
import { ClinicManager } from '../domain/ClinicManager';
import { StorageService } from '../services/storageService';
import { isValidCRP } from '../utils/validators';
import { maskPhone } from '../utils/formatters';
import { Plus, Edit2, Trash2, X, Save, UserCheck, Phone, Mail, Award, BookOpen } from 'lucide-react';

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
      setToast({ message: 'CRP Inválido! Formato esperado: 00/00000', type: 'error' });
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
      setToast({ message: error.message || 'Erro ao salvar psicólogo', type: 'error' });
    }
  };

  const psychologists = clinic.getPsychologists();

  const getApproachBadge = (approach: string) => {
    switch (approach) {
      case 'TCC':
        return 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Psicanalise':
        return 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case 'Humanista':
        return 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      default:
        return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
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
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Total de profissionais cadastrados: <strong className="text-slate-800 dark:text-white">{psychologists.length}</strong></p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md shadow-emerald-600/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Psicólogo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {psychologists.map(psy => (
              <div 
                key={psy.id} 
                className="group bg-white dark:bg-slate-900 rounded-3xl shadow-xs border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-base group-hover:scale-105 transition-transform">
                        {psy.name.replace('Dr(a).', '').replace('Dr.', '').replace('Dra.', '').trim().charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white leading-snug">{psy.name}</h4>
                        <div className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md mt-0.5">
                          <Award className="w-3 h-3 text-slate-400" />
                          <span>CRP {psy.crp}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${getApproachBadge(psy.approach)}`}>
                      <BookOpen className="w-3 h-3" />
                      {psy.approach}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50/80 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 mb-5">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{psy.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{psy.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => handleEdit(psy)} 
                    className="flex items-center space-x-1 px-3 py-1.5 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-xl text-xs font-semibold transition"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(psy.id)} 
                    className="flex items-center space-x-1 px-3 py-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl text-xs font-semibold transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Desativar</span>
                  </button>
                </div>
              </div>
            ))}

            {psychologists.length === 0 && (
              <div className="col-span-full py-16 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800">
                Nenhum profissional cadastrado no corpo clínico.
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200/80 dark:border-slate-800 max-w-3xl mx-auto">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {editingId ? 'Editar Psicólogo' : 'Cadastrar Novo Psicólogo'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Registre os dados e a formação teórica do especialista.</p>
            </div>
            <button onClick={resetForm} className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Nome Completo (com titulação)</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Ex: Dra. Juliana Santos" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">E-mail Profissional</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="juliana@psicoclin.com.br" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Telefone de Atendimento</label>
                <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: maskPhone(e.target.value)})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="(00) 00000-0000" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Registro CRP (Formato: 00/00000)</label>
                <input required type="text" placeholder="06/123456" value={formData.crp} onChange={e => setFormData({...formData, crp: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm font-mono" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Abordagem Teórica Principal</label>
                <select value={formData.approach} onChange={e => setFormData({...formData, approach: e.target.value as TheoreticalApproach})} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 focus:ring-2 focus:ring-emerald-500 text-sm">
                  <option value="TCC">TCC (Terapia Cognitivo-Comportamental)</option>
                  <option value="Psicanalise">Psicanálise</option>
                  <option value="Humanista">Humanista (Centrada na Pessoa)</option>
                  <option value="Gestalt-terapia">Gestalt-terapia</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button type="button" onClick={resetForm} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold transition">
                Cancelar
              </button>
              <button type="submit" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition">
                <Save className="w-4 h-4" />
                <span>Salvar Profissional</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
