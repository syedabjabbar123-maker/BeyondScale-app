import React from 'react';
import { WarningFlag } from '../../types/assessment';
import { ShieldAlert, AlertTriangle, AlertCircle, Info, CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  flags: WarningFlag[];
  onGoToSection?: (sectionId: string) => void;
}

export const WarningFlagsList: React.FC<Props> = ({ flags, onGoToSection }) => {
  if (flags.length === 0) {
    return (
      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-center text-slate-400">
        <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
        <p className="text-sm font-semibold text-white">No High-Risk Warning Flags Identified</p>
        <p className="text-xs text-slate-400 mt-1">Your screening responses show low probability of unscreened airway or liver risks.</p>
      </div>
    );
  }

  const categoryIcons: Record<string, string> = {
    sleep: '🌙',
    liver: '🫀',
    medication: '💊',
    muscle: '⚡',
    biology: '🧬',
    access: '🛡️'
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
        <ShieldAlert className="w-4 h-4" />
        Unscreened Risk Screening
      </div>
      <h3 className="text-xl font-extrabold text-white">
        Critical Health Flags Beyond Scale Weight ({flags.length})
      </h3>

      <div className="space-y-4">
        {flags.map((flag) => (
          <div
            key={flag.id}
            className={`p-5 rounded-2xl border transition-all ${
              flag.severity === 'high'
                ? 'bg-amber-950/20 border-amber-500/40 text-slate-200'
                : 'bg-slate-950 border-slate-800 text-slate-300'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{categoryIcons[flag.category] || '⚠️'}</span>
                <h4 className="font-bold text-base text-white">{flag.title}</h4>
              </div>
              <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shrink-0 ${
                flag.severity === 'high'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-slate-800 text-slate-300'
              }`}>
                {flag.severity === 'high' ? 'High Priority' : 'Moderate Priority'}
              </span>
            </div>

            <p className="text-xs font-semibold text-slate-300 mb-2">
              {flag.summary}
            </p>

            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              {flag.detailedReason}
            </p>

            <div className="p-3 bg-slate-900 rounded-xl border border-teal-500/30 text-xs text-teal-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <strong>Recommended Next Step:</strong> {flag.recommendedAction}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
