import React, { useState } from 'react';
import { AssessmentResult, AssessmentInput } from '../../types/assessment';
import { Stethoscope, Printer, Copy, Check, FileText, Activity } from 'lucide-react';

interface Props {
  result: AssessmentResult;
  input: AssessmentInput;
  onOpenPrintModal?: () => void;
}

export const DoctorDiscussionGuide: React.FC<Props> = ({
  result,
  input,
  onOpenPrintModal
}) => {
  const [copied, setCopied] = useState(false);

  const formatBriefText = () => {
    return `CLINICAL SUMMARY & DOCTOR DISCUSSION BRIEF
Patient Age: ${input.age} | Sex: ${input.sex} | BMI: ${result.bmi} kg/m² (${result.bmiCategory})
Waist-to-Height Ratio: ${result.waistToHeightRatio} (${result.wthrRisk})
Edmonton Obesity Staging System (EOSS): Stage ${result.eoss.stage} - ${result.eoss.title}

UNSCREENED RISK SCREENERS:
- Sleep Apnea Risk (STOP-BANG): ${result.sleepApneaRiskLevel} (${result.sleepApneaRiskScore}/100)
- Fatty Liver (MASLD) Suspicion Index: ${result.fattyLiverRiskLevel} (${result.fattyLiverRiskScore}/100)
- Muscle Loss (Sarcopenia) Risk Index: ${result.muscleLossRiskLevel} (${result.muscleLossRiskScore}/100)
- Biological Regain Set-Point Defense: ${result.setPointRegainLevel}

PRESCRIBED MEDICATIONS REVIEWED:
${result.medicationsAnalyzed.length > 0 
  ? result.medicationsAnalyzed.map(m => `- ${m.name} (${m.weightEffect})`).join('\n')
  : 'None selected'}

RECOMMENDED CLINICAL LAB & DIAGNOSTIC REQUESTS:
${result.recommendedLabTests.map(t => `- ${mFormat(t)}`).join('\n')}

TALKING POINTS & QUESTIONS FOR PHYSICIAN:
${result.doctorDiscussionQuestions.map(q => `- ${q}`).join('\n')}
`;
  };

  const mFormat = (str: string) => str;

  const handleCopy = () => {
    navigator.clipboard.writeText(formatBriefText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">
            <Stethoscope className="w-4 h-4" />
            Physician Collaboration Tool
          </div>
          <h3 className="text-xl font-extrabold text-white">
            Doctor Discussion Brief &amp; Lab Request Guide
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copied ? 'Copied Brief' : 'Copy Text'}</span>
          </button>

          {onOpenPrintModal && (
            <button
              onClick={onOpenPrintModal}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-md transition-all hover:scale-105"
            >
              <Printer className="w-4 h-4" />
              <span>Print Brief</span>
            </button>
          )}
        </div>
      </div>

      {/* Suggested Questions to Ask Your Doctor */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wider text-teal-300">
          Key Conversation Questions
        </h4>
        <div className="space-y-2">
          {result.doctorDiscussionQuestions.map((q, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs font-medium text-slate-200 flex items-start gap-3"
            >
              <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-300 font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{q}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Lab Tests to Request */}
      <div className="space-y-3 pt-2">
        <h4 className="text-sm font-bold text-white uppercase tracking-wider text-teal-300">
          Targeted Lab &amp; Diagnostic Orders
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {result.recommendedLabTests.map((lab, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0"></span>
              <span>{lab}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
