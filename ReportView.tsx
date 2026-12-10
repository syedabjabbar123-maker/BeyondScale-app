import React, { useState } from 'react';
import { AssessmentResult, AssessmentInput } from '../../types/assessment';
import { EOSSCard } from './EOSSCard';
import { HealthRadarChart } from './HealthRadarChart';
import { BiologicalRegainExplainer } from './BiologicalRegainExplainer';
import { WarningFlagsList } from './WarningFlagsList';
import { DoctorDiscussionGuide } from './DoctorDiscussionGuide';
import { CareAccessPlaybook } from './CareAccessPlaybook';
import { 
  FileText, 
  ShieldAlert, 
  Activity, 
  Dna, 
  Stethoscope, 
  ShieldCheck, 
  RotateCcw,
  Printer,
  Sparkles
} from 'lucide-react';

interface Props {
  result: AssessmentResult;
  input: AssessmentInput;
  onRetake: () => void;
  onOpenPrintModal?: () => void;
}

export const ReportView: React.FC<Props> = ({
  result,
  input,
  onRetake,
  onOpenPrintModal
}) => {
  const [activeSection, setActiveSection] = useState<'all' | 'staging' | 'flags' | 'biology' | 'doctor' | 'access'>('all');

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Report Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950/60 to-slate-900 p-6 sm:p-8 rounded-3xl border border-teal-500/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Holistic Assessment Completed
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            BeyondScale Personal Health Report
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Evaluated using Edmonton Obesity Staging System (EOSS), STOP-BANG sleep screening, waist-to-height ratio, set-point biology metrics, and care access factors.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {onOpenPrintModal && (
            <button
              onClick={onOpenPrintModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-lg transition-all hover:scale-105"
            >
              <Printer className="w-4 h-4" />
              <span>Print Clinical Brief</span>
            </button>
          )}

          <button
            onClick={onRetake}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Assessment</span>
          </button>
        </div>
      </div>

      {/* Quick Section Filter Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-semibold">
        {[
          { id: 'all', label: 'Complete Report View', icon: FileText },
          { id: 'staging', label: 'EOSS & Staging', icon: ShieldCheck },
          { id: 'flags', label: `Warning Flags (${result.warningFlags.length})`, icon: ShieldAlert },
          { id: 'biology', label: 'Set-Point Biology', icon: Dna },
          { id: 'doctor', label: 'Doctor Guide & Labs', icon: Stethoscope },
          { id: 'access', label: 'Care & Insurance', icon: Activity }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as typeof activeSection)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap border transition-all ${
                isActive
                  ? 'bg-teal-600 text-white border-teal-400 shadow-md'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid: EOSS & Radar Chart side-by-side */}
      {(activeSection === 'all' || activeSection === 'staging') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <EOSSCard
              eoss={result.eoss}
              bmi={result.bmi}
              bmiCategory={result.bmiCategory}
              waistToHeightRatio={result.waistToHeightRatio}
              wthrRisk={result.wthrRisk}
            />
          </div>
          <div>
            <HealthRadarChart scores={result.radarScores} />
          </div>
        </div>
      )}

      {/* Unscreened Warning Flags */}
      {(activeSection === 'all' || activeSection === 'flags') && (
        <WarningFlagsList flags={result.warningFlags} />
      )}

      {/* Biological Weight Regain Explainer */}
      {(activeSection === 'all' || activeSection === 'biology') && (
        <BiologicalRegainExplainer
          regainScore={result.setPointRegainScore}
          regainLevel={result.setPointRegainLevel}
          weightRegainCount={input.weightRegainCount}
          dietCyclesCount={input.dietCyclesCount}
        />
      )}

      {/* Doctor Discussion Guide & Laboratory Request Orders */}
      {(activeSection === 'all' || activeSection === 'doctor') && (
        <DoctorDiscussionGuide
          result={result}
          input={input}
          onOpenPrintModal={onOpenPrintModal}
        />
      )}

      {/* Care Access & Insurance Navigation Playbook */}
      {(activeSection === 'all' || activeSection === 'access') && (
        <CareAccessPlaybook
          readinessScore={result.insuranceReadinessScore}
          insuranceType={input.insuranceType}
          hadPriorAuthDenial={input.hadPriorAuthDenial}
        />
      )}

    </div>
  );
};
