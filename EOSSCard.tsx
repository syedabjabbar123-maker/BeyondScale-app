import React from 'react';
import { EOSSDetails } from '../../types/assessment';
import { ShieldCheck, Activity, Info, Heart, AlertTriangle } from 'lucide-react';

interface Props {
  eoss: EOSSDetails;
  bmi: number;
  bmiCategory: string;
  waistToHeightRatio: number;
  wthrRisk: string;
}

export const EOSSCard: React.FC<Props> = ({
  eoss,
  bmi,
  bmiCategory,
  waistToHeightRatio,
  wthrRisk
}) => {
  const stageColors: Record<number, string> = {
    0: 'from-emerald-500/20 to-teal-900/30 border-emerald-500/40 text-emerald-300',
    1: 'from-cyan-500/20 to-teal-900/30 border-cyan-500/40 text-cyan-300',
    2: 'from-amber-500/20 to-slate-900/40 border-amber-500/40 text-amber-300',
    3: 'from-orange-500/20 to-slate-900/40 border-orange-500/40 text-orange-300',
    4: 'from-rose-500/20 to-slate-900/40 border-rose-500/40 text-rose-300'
  };

  const stageBadgeBg: Record<number, string> = {
    0: 'bg-emerald-500 text-slate-950',
    1: 'bg-cyan-500 text-slate-950',
    2: 'bg-amber-500 text-slate-950',
    3: 'bg-orange-500 text-slate-950',
    4: 'bg-rose-500 text-white'
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      
      {/* Title & EOSS Stage Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">
            <ShieldCheck className="w-4 h-4" />
            Clinical Staging Model (Beyond BMI)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Edmonton Obesity Staging System (EOSS)
          </h2>
        </div>

        <div className={`px-4 py-2.5 rounded-2xl border font-bold text-sm flex items-center gap-3 bg-gradient-to-r ${stageColors[eoss.stage]}`}>
          <span className={`w-8 h-8 rounded-xl font-extrabold text-lg flex items-center justify-center shadow-md ${stageBadgeBg[eoss.stage]}`}>
            {eoss.stage}
          </span>
          <div>
            <div className="text-xs uppercase font-bold text-slate-300">Clinical Stage</div>
            <div className="text-white text-base">Stage {eoss.stage}</div>
          </div>
        </div>
      </div>

      {/* Description & Action */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-white">{eoss.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {eoss.description}
        </p>
        <div className="p-4 bg-slate-950 rounded-2xl border border-teal-500/30 text-xs text-teal-200 leading-relaxed flex items-start gap-2.5">
          <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
          <div>
            <strong>Recommended Clinical Focus:</strong> {eoss.actionRecommendation}
          </div>
        </div>
      </div>

      {/* Metric Comparison: EOSS vs BMI vs Waist-to-Height */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        
        {/* BMI Box */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Scale BMI (Height/Weight)
          </span>
          <div className="text-2xl font-extrabold text-white mb-1">
            {bmi} <span className="text-xs font-normal text-slate-400">kg/m²</span>
          </div>
          <div className="text-xs font-semibold text-slate-300">{bmiCategory}</div>
          <p className="text-[10px] text-slate-500 mt-2">
            *BMI does not distinguish visceral fat from muscle mass or airway function.
          </p>
        </div>

        {/* Waist to Height Ratio Box */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Waist-to-Height Ratio (WtHR)
          </span>
          <div className="text-2xl font-extrabold text-teal-300 mb-1">
            {waistToHeightRatio}
          </div>
          <div className={`text-xs font-semibold ${waistToHeightRatio >= 0.6 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {wthrRisk}
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Target WtHR is &lt;0.5. Values &gt;0.6 correlate strongly with liver fat and metabolic syndrome.
          </p>
        </div>

        {/* Risk Dimensions */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5 text-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            EOSS Health Dimensions
          </span>
          <div className="flex justify-between text-slate-300">
            <span>Metabolic Health:</span>
            <span className="font-semibold text-teal-300">{eoss.metabolicRisk}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Physical Function:</span>
            <span className="font-semibold text-teal-300">{eoss.physicalRisk}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Psychological Impact:</span>
            <span className="font-semibold text-teal-300">{eoss.mentalRisk}</span>
          </div>
        </div>

      </div>

    </div>
  );
};
