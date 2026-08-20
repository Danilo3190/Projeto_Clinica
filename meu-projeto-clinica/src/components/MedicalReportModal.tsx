import React from 'react';
import { Patient } from '../domain/Patient';
import { Printer, X } from 'lucide-react';

interface MedicalReportModalProps {
  patient: Patient | null;
  onClose: () => void;
}

export const MedicalReportModal: React.FC<MedicalReportModalProps> = ({ patient, onClose }) => {
  if (!patient) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800">
        
        {/* Cabecalho do Modal (Oculto na impressao) */}
        <div className="no-print p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 dark:text-white">Prontuario e Evolucao Clinica</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow transition"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Gerar PDF</span>
            </button>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Folha Oficial de Prontuario (Padrao de Impressao) */}
        <div className="p-8 overflow-y-auto flex-1 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">
          <div className="border-b pb-4 mb-6 text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">PsicoClin - Clinica Integrada de Psicologia</h2>
            <p className="text-xs text-slate-500">Documento Confidencial de Saude Mental - Protegido pela LGPD</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl">
            <div><strong>Paciente:</strong> {patient.name}</div>
            <div><strong>CPF:</strong> {patient.cpf}</div>
            <div><strong>Nascimento:</strong> {patient.birthDate}</div>
            <div><strong>Telefone:</strong> {patient.phone}</div>
            <div className="col-span-2"><strong>Queixa Principal:</strong> {patient.mainComplaint}</div>
          </div>

          <div className="mb-4">
            <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-base border-b pb-1">
              Historico Cronologico de Evolucoes Clinicas
            </h4>
            {patient.medicalHistory.length === 0 ? (
              <p className="text-sm text-slate-500 italic">Nenhum registro de atendimento registrado ate o momento.</p>
            ) : (
              <div className="space-y-3">
                {patient.medicalHistory.map((entry, index) => (
                  <div key={index} className="p-3 border-l-2 border-emerald-500 bg-slate-50/70 dark:bg-slate-800/30 rounded text-sm">
                    {entry}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-12 text-center text-xs text-slate-400 pt-8 border-t">
            <div className="w-64 border-t border-slate-400 mx-auto mb-2"></div>
            Assinatura do Profissional Responsavel / CRP
          </div>
        </div>
      </div>
    </div>
  );
};
