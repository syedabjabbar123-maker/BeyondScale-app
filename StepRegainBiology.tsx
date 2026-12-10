import React from 'react';
import { AssessmentInput } from '../../types/assessment';
import { Dna, RefreshCw, Zap, HeartHandshake, ShieldAlert } from 'lucide-react';

interface Props {
  input: AssessmentInput;
  onChange: (updated: Partial<AssessmentInput>) => void;
}

export const StepRegainBiology: React.FC<Props> = ({ input, onChange }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/30 to-slate-900 p-6 rounded-2xl border border-rose-500/20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Dna className="w-6 h-6 text-rose-400" />
          Weight Regain Biology &amp; Diet History
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Weight regain after dieting is not a personal failure—it is driven by evolutionary biological responses where hunger hormones surge and metabolism slows down.
        </p>
      </div>

      {/* Regain & Dieting History Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Diet Cycles Count */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">
              Major Dieting Attempts in Lifetime
            </label>
            <span className="text-sm font-bold text-rose-300">{input.dietCyclesCount} times</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            value={input.dietCyclesCount}
            onChange={(e) => onChange({ dietCyclesCount: parseInt(e.target.value) })}
            className="w-full accent-rose-500 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>0</span>
            <span>5+ cycles</span>
            <span>15+</span>
          </div>
        </div>

        {/* Regain Count */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">
              Times Lost 15+ lbs &amp; Regained
            </label>
            <span className="text-sm font-bold text-rose-300">{input.weightRegainCount} times</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={input.weightRegainCount}
            onChange={(e) => onChange({ weightRegainCount: parseInt(e.target.value) })}
            className="w-full accent-rose-500 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>0</span>
            <span>3+ regain cycles</span>
            <span>10</span>
          </div>
        </div>

      </div>

      {/* Biological Symptoms Checklist */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-rose-400" />
          Check any biological defense symptoms you have experienced during or after diets:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          {/* Extreme Hunger (Ghrelin Surge) */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.extremeHungerAfterDiets ? 'bg-rose-500/10 border-rose-500/40 text-rose-100' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.extremeHungerAfterDiets}
              onChange={(e) => onChange({ extremeHungerAfterDiets: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-rose-600 focus:ring-rose-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Extreme, Uncontrollable Hunger After Weight Loss</div>
              <div className="text-[11px] text-slate-400">Intense biological drive to eat that feels far stronger than normal hunger (Ghrelin hormone spike).</div>
            </div>
          </label>

          {/* Rapid Loss Without Resistance */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.rapidWeightLossWithoutResistance ? 'bg-rose-500/10 border-rose-500/40 text-rose-100' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.rapidWeightLossWithoutResistance}
              onChange={(e) => onChange({ rapidWeightLossWithoutResistance: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-rose-600 focus:ring-rose-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Rapid Caloric Restriction Without Strength Training</div>
              <div className="text-[11px] text-slate-400">Previous diets focused purely on cutting calories without resistance exercise or high protein intake.</div>
            </div>
          </label>

          {/* Experienced Muscle Loss */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.experiencedMuscleLoss ? 'bg-rose-500/10 border-rose-500/40 text-rose-100' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.experiencedMuscleLoss}
              onChange={(e) => onChange({ experiencedMuscleLoss: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-rose-600 focus:ring-rose-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Noticeable Strength Loss or Weakness</div>
              <div className="text-[11px] text-slate-400">Feeling weaker, losing muscle tone, or having trouble lifting objects after dieting.</div>
            </div>
          </label>

          {/* Experienced Stigma */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.experiencedStigmaOrShame ? 'bg-rose-500/10 border-rose-500/40 text-rose-100' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.experiencedStigmaOrShame}
              onChange={(e) => onChange({ experiencedStigmaOrShame: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-rose-600 focus:ring-rose-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Experienced Weight Stigma or Blame</div>
              <div className="text-[11px] text-slate-400">Felt dismissed, blamed, or shamed by healthcare providers or others regarding weight regain.</div>
            </div>
          </label>

        </div>
      </div>

      {/* Empathy Science Box */}
      <div className="p-4 bg-slate-900 border border-teal-500/30 rounded-2xl flex items-start gap-3 text-slate-300 text-xs leading-relaxed">
        <HeartHandshake className="w-6 h-6 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white block mb-1 text-sm">The Science of Set-Point Defense:</strong>
          When body mass drops, the brain&apos;s hypothalamus responds as if surviving a famine. It increases ghrelin by up to 24%, drops leptin signaling, and reduces resting metabolic rate by 200–400 calories/day beyond normal expectation. Effective modern care works WITH biology, not against it.
        </div>
      </div>
    </div>
  );
};
