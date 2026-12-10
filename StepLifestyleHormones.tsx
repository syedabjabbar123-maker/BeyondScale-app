import React from 'react';
import { AssessmentInput } from '../../types/assessment';
import { Moon, Zap, Flame, Users, Sparkles } from 'lucide-react';

interface Props {
  input: AssessmentInput;
  onChange: (updated: Partial<AssessmentInput>) => void;
}

export const StepLifestyleHormones: React.FC<Props> = ({ input, onChange }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-2xl border border-indigo-500/20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Moon className="w-6 h-6 text-indigo-400" />
          Sleep, Stress &amp; Family History
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Sleep deprivation and elevated cortisol alter hunger signaling in the brain. Genetic predispositions heavily influence insulin response and fat storage locations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Sleep Duration */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Moon className="w-4 h-4 text-indigo-400" />
              Average Nightly Sleep Duration
            </label>
            <span className="text-sm font-bold text-indigo-300">{input.sleepHours} hours</span>
          </div>
          <input
            type="range"
            min="4"
            max="10"
            step="0.5"
            value={input.sleepHours}
            onChange={(e) => onChange({ sleepHours: parseFloat(e.target.value) })}
            className="w-full accent-indigo-500 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>&lt; 5 hrs (Severe sleep debt)</span>
            <span>7-8 hrs (Optimal)</span>
            <span>10+ hrs</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Sleeping less than 6 hours per night increases ghrelin (hunger hormone) by up to 15% and reduces insulin sensitivity.
          </p>
        </div>

        {/* Sleep Quality */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Restorative Sleep Quality
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['poor', 'fair', 'good', 'excellent'] as const).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onChange({ sleepQuality: q })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${
                  input.sleepQuality === q
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {q} Rest
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 mt-3 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={input.shiftWork}
              onChange={(e) => onChange({ shiftWork: e.target.checked })}
              className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Works Night Shifts / Irregular Rotating Schedule</span>
          </label>
        </div>

        {/* Stress Level & Cortisol */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Chronic Daily Stress Rating
            </label>
            <span className="text-sm font-bold text-amber-400">{input.stressLevel} / 10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={input.stressLevel}
            onChange={(e) => onChange({ stressLevel: parseInt(e.target.value) })}
            className="w-full accent-amber-500 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>1 (Low)</span>
            <span>5 (Moderate)</span>
            <span>10 (Severe / Chronic)</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Chronic elevated stress spikes cortisol, which promotes visceral abdominal fat storage and triggers emotional cravings for energy-dense foods.
          </p>
        </div>

        {/* Emotional Cravings */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <label className="text-xs font-semibold text-slate-300 block mb-1">
            Stress-Induced or Emotional Cravings
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['never', 'sometimes', 'frequent', 'daily'] as const).map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => onChange({ emotionalEatingFreq: freq })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${
                  input.emotionalEatingFreq === freq
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Family History Section */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-base font-semibold text-white">
          <Users className="w-5 h-5 text-teal-400" />
          <span>Family History &amp; Genetic Predispositions</span>
        </div>
        <p className="text-xs text-slate-400">
          Check any condition that affects first-degree relatives (parents, siblings, children). Genetic factors account for 40-70% of susceptibility to obesity and metabolic syndrome.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          
          <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            input.familyDiabetes ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.familyDiabetes}
              onChange={(e) => onChange({ familyDiabetes: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-medium">Type 2 Diabetes / Prediabetes</span>
          </label>

          <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            input.familyHeartDisease ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.familyHeartDisease}
              onChange={(e) => onChange({ familyHeartDisease: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-medium">Early Cardiovascular Disease</span>
          </label>

          <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            input.familyFattyLiver ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.familyFattyLiver}
              onChange={(e) => onChange({ familyFattyLiver: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-medium">Fatty Liver (MASLD/NAFLD)</span>
          </label>

          <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            input.familySevereObesity ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.familySevereObesity}
              onChange={(e) => onChange({ familySevereObesity: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-medium">Severe / Early-Onset Obesity</span>
          </label>

          <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            input.familyPCOSOrThyroid ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-300'
          }`}>
            <input
              type="checkbox"
              checked={input.familyPCOSOrThyroid}
              onChange={(e) => onChange({ familyPCOSOrThyroid: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-medium">PCOS or Thyroid Dysfunction</span>
          </label>

        </div>
      </div>
    </div>
  );
};
