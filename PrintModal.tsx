import React from 'react';
import { AssessmentResult, AssessmentInput } from '../types/assessment';
import { X, Printer, CheckCircle2, ShieldCheck, Stethoscope } from 'lucide-react';

interface Props {
  result: AssessmentResult;
  input: AssessmentInput;
  onClose: () => void;
}

export const PrintModal: React.FC<Props> = ({ result, input, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Printer className="w-5 h-5 text-teal-400" />
            <span>Printable Doctor Clinical Brief</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold shadow transition-all"
            >
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-100 print:text-black print:bg-white print:p-0 print:border-none font-sans">
          
          {/* Header */}
          <div className="border-b border-slate-700 print:border-black pb-4">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-xl font-bold text-teal-300 print:text-black uppercase tracking-tight">
                  BeyondScale Clinical Brief
                </h1>
                <p className="text-xs text-slate-400 print:text-gray-600">
                  Comprehensive Obesity &amp; Metabolic Risk Screening
                </p>
              </div>
              <div className="text-right text-xs text-slate-400 print:text-gray-600">
                <div>Date: {new Date().toLocaleDateString()}</div>
                <div>Edmonton Stage: EOSS Stage {result.eoss.stage}</div>
              </div>
            </div>
          </div>

          {/* Demographics & Baseline */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-950 print:bg-gray-100 p-4 rounded-xl border border-slate-800 print:border-gray-300 text-xs">
            <div>
              <span className="text-slate-400 print:text-gray-600 block">Age / Sex</span>
              <strong className="text-white print:text-black">{input.age} yrs / {input.sex}</strong>
            </div>
            <div>
              <span className="text-slate-400 print:text-gray-600 block">BMI &amp; Class</span>
              <strong className="text-white print:text-black">{result.bmi} kg/m² ({result.bmiCategory})</strong>
            </div>
            <div>
              <span className="text-slate-400 print:text-gray-600 block">Waist-to-Height</span>
              <strong className="text-teal-300 print:text-black">{result.waistToHeightRatio} ({result.wthrRisk})</strong>
            </div>
            <div>
              <span className="text-slate-400 print:text-gray-600 block">EOSS Staging</span>
              <strong className="text-teal-300 print:text-black">Stage {result.eoss.stage}</strong>
            </div>
          </div>

          {/* Unscreened Screener Scores */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-300 print:text-black border-b border-slate-800 print:border-gray-300 pb-1">
              Unscreened Risk Screener Summary
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-950 print:bg-gray-50 rounded-lg border border-slate-800 print:border-gray-300">
                <span className="text-slate-400 print:text-gray-600 block">STOP-BANG Sleep Apnea Screener:</span>
                <strong className="text-amber-300 print:text-black">{result.sleepApneaRiskLevel} Risk ({result.sleepApneaRiskScore}/100)</strong>
              </div>
              <div className="p-3 bg-slate-950 print:bg-gray-50 rounded-lg border border-slate-800 print:border-gray-300">
                <span className="text-slate-400 print:text-gray-600 block">Fatty Liver (MASLD) Suspicion Index:</span>
                <strong className="text-amber-300 print:text-black">{result.fattyLiverRiskLevel} ({result.fattyLiverRiskScore}/100)</strong>
              </div>
              <div className="p-3 bg-slate-950 print:bg-gray-50 rounded-lg border border-slate-800 print:border-gray-300">
                <span className="text-slate-400 print:text-gray-600 block">Sarcopenia / Muscle Loss Risk:</span>
                <strong className="text-amber-300 print:text-black">{result.muscleLossRiskLevel} ({result.muscleLossRiskScore}/100)</strong>
              </div>
              <div className="p-3 bg-slate-950 print:bg-gray-50 rounded-lg border border-slate-800 print:border-gray-300">
                <span className="text-slate-400 print:text-gray-600 block">Biological Regain Set-Point Defense:</span>
                <strong className="text-amber-300 print:text-black">{result.setPointRegainLevel}</strong>
              </div>
            </div>
          </div>

          {/* Prescribed Medications Review */}
          {result.medicationsAnalyzed.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-300 print:text-black border-b border-slate-800 print:border-gray-300 pb-1">
                Prescription Medications Reviewed
              </h3>
              <ul className="text-xs space-y-1 list-disc list-inside text-slate-300 print:text-black">
                {result.medicationsAnalyzed.map(m => (
                  <li key={m.id}>
                    <strong>{m.name}:</strong> {m.mechanism}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requested Diagnostic & Laboratory Orders */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-300 print:text-black border-b border-slate-800 print:border-gray-300 pb-1">
              Targeted Lab &amp; Diagnostic Orders Requested
            </h3>
            <ul className="text-xs space-y-1 list-disc list-inside text-slate-300 print:text-black">
              {result.recommendedLabTests.map((lab, i) => (
                <li key={i}>{lab}</li>
              ))}
            </ul>
          </div>

          {/* Questions for Physician */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-300 print:text-black border-b border-slate-800 print:border-gray-300 pb-1">
              Physician Talking Points
            </h3>
            <ol className="text-xs space-y-1 list-decimal list-inside text-slate-300 print:text-black">
              {result.doctorDiscussionQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </div>

        </div>

      </div>
    </div>
  );
};
