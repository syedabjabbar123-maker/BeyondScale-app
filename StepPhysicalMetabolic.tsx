import React from 'react';
import { AssessmentInput } from '../../types/assessment';
import { 
  Ruler, 
  Weight, 
  Moon, 
  Activity, 
  AlertCircle, 
  HelpCircle,
  ShieldAlert,
  Info
} from 'lucide-react';

interface Props {
  input: AssessmentInput;
  onChange: (updated: Partial<AssessmentInput>) => void;
}

export const StepPhysicalMetabolic: React.FC<Props> = ({ input, onChange }) => {
  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950/40 to-slate-900 p-6 rounded-2xl border border-teal-500/20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Activity className="w-6 h-6 text-teal-400" />
          Physical & Unscreened Warning Signs
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Weight on a scale cannot measure airway stability, liver fat, or metabolic health. Enter your measurements and check any unscreened physical symptoms below.
        </p>
      </div>

      {/* Metric vs Imperial Toggle */}
      <div className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
        <span className="text-sm font-semibold text-slate-300">Unit Preference</span>
        <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            type="button"
            onClick={() => onChange({ useMetric: false })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              !input.useMetric ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Imperial (lbs, ft/in)
          </button>
          <button
            type="button"
            onClick={() => onChange({ useMetric: true })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              input.useMetric ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Metric (kg, cm)
          </button>
        </div>
      </div>

      {/* Measurements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Height */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <label className="block text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
            <Ruler className="w-4 h-4 text-teal-400" />
            Height
          </label>
          {!input.useMetric ? (
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="number"
                  min="3"
                  max="7"
                  value={input.heightFt || ''}
                  onChange={(e) => onChange({ heightFt: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                  placeholder="Ft"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Feet</span>
              </div>
              <div className="flex-1">
                <input
                  type="number"
                  min="0"
                  max="11"
                  value={input.heightIn || ''}
                  onChange={(e) => onChange({ heightIn: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                  placeholder="In"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Inches</span>
              </div>
            </div>
          ) : (
            <div>
              <input
                type="number"
                min="100"
                max="250"
                value={input.heightCm || ''}
                onChange={(e) => onChange({ heightCm: parseInt(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="cm"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Centimeters</span>
            </div>
          )}
        </div>

        {/* Weight */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <label className="block text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
            <Weight className="w-4 h-4 text-teal-400" />
            Current Weight
          </label>
          {!input.useMetric ? (
            <div>
              <input
                type="number"
                min="70"
                max="700"
                value={input.weightLbs || ''}
                onChange={(e) => onChange({ weightLbs: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="lbs"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Pounds</span>
            </div>
          ) : (
            <div>
              <input
                type="number"
                min="30"
                max="350"
                value={input.weightKg || ''}
                onChange={(e) => onChange({ weightKg: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="kg"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Kilograms</span>
            </div>
          )}
        </div>

        {/* Waist Circumference */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-400" />
              Waist (at navel)
            </label>
            <div className="group relative">
              <HelpCircle className="w-3.5 h-3.5 text-slate-500 cursor-help" />
              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block w-56 bg-slate-850 p-2.5 rounded-lg border border-slate-700 text-[11px] text-slate-300 shadow-xl z-20">
                Waist circumference divided by height predicts visceral organ fat far more accurately than total weight alone.
              </div>
            </div>
          </div>
          {!input.useMetric ? (
            <div>
              <input
                type="number"
                min="20"
                max="90"
                value={input.waistIn || ''}
                onChange={(e) => onChange({ waistIn: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="inches"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Inches at belly button</span>
            </div>
          ) : (
            <div>
              <input
                type="number"
                min="50"
                max="230"
                value={input.waistCm || ''}
                onChange={(e) => onChange({ waistCm: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="cm"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Centimeters</span>
            </div>
          )}
        </div>

        {/* Neck Circumference */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-teal-400" />
              Neck Size
            </label>
            <div className="group relative">
              <HelpCircle className="w-3.5 h-3.5 text-slate-500 cursor-help" />
              <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block w-56 bg-slate-850 p-2.5 rounded-lg border border-slate-700 text-[11px] text-slate-300 shadow-xl z-20">
                Neck circumference (&gt;17&quot; men, &gt;16&quot; women) is a clinical predictor for upper airway collapse during sleep (Sleep Apnea).
              </div>
            </div>
          </div>
          {!input.useMetric ? (
            <div>
              <input
                type="number"
                min="10"
                max="30"
                step="0.5"
                value={input.neckIn || ''}
                onChange={(e) => onChange({ neckIn: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="inches"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Inches around collar</span>
            </div>
          ) : (
            <div>
              <input
                type="number"
                min="25"
                max="75"
                value={input.neckCm || ''}
                onChange={(e) => onChange({ neckCm: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-teal-500 focus:outline-none"
                placeholder="cm"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Centimeters</span>
            </div>
          )}
        </div>

      </div>

      {/* Unscreened Warning Signs Checklist */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-white">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <span>Unscreened Warning Signs Checklist</span>
        </div>
        <p className="text-xs text-slate-400">
          Check any of the following symptoms you experience. These indicate biological risks that are frequently overlooked when medical evaluations focus on scale weight alone.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          {/* Loud Snoring */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.loudSnoring ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.loudSnoring}
              onChange={(e) => onChange({ loudSnoring: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Loud, Frequent Snoring</div>
              <div className="text-[11px] text-slate-400">Snoring loudly enough to be heard through closed doors or causing sleep partner to complain.</div>
            </div>
          </label>

          {/* Gasping or Choking Awake */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.gaspingWaking ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.gaspingWaking}
              onChange={(e) => onChange({ gaspingWaking: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Gasping or Breathing Pauses at Night</div>
              <div className="text-[11px] text-slate-400">Waking up gasping for air, dry-mouthed, or observed by someone to stop breathing.</div>
            </div>
          </label>

          {/* Persistent Fatigue */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.daytimeFatigue ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.daytimeFatigue}
              onChange={(e) => onChange({ daytimeFatigue: e.target.checked, persistentExhaustion: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Unexplained Daytime Fatigue &amp; Exhaustion</div>
              <div className="text-[11px] text-slate-400">Feeling constantly tired or sleepy during reading, watching TV, or driving despite full hours in bed.</div>
            </div>
          </label>

          {/* Morning Headaches */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.morningHeadaches ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.morningHeadaches}
              onChange={(e) => onChange({ morningHeadaches: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Frequent Morning Headaches</div>
              <div className="text-[11px] text-slate-400">Waking up with dull head pressure, often a sign of nocturnal oxygen desaturation (hypoxia).</div>
            </div>
          </label>

          {/* High Blood Pressure */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.highBloodPressure ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.highBloodPressure}
              onChange={(e) => onChange({ highBloodPressure: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Diagnosed High Blood Pressure (Hypertension)</div>
              <div className="text-[11px] text-slate-400">Currently taking blood pressure medication or diagnosed with elevated BP (&gt;130/80 mmHg).</div>
            </div>
          </label>

          {/* Right Upper Quadrant Discomfort (Fatty Liver sign) */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.ruqDiscomfort ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.ruqDiscomfort}
              onChange={(e) => onChange({ ruqDiscomfort: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Right Upper Abdomen Fullness / Discomfort</div>
              <div className="text-[11px] text-slate-400">Vague pressure or heavy sensation under the right rib cage (potential sign of fatty liver / MASLD).</div>
            </div>
          </label>

          {/* Dark Skin Patches (Acanthosis Nigricans) */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.darkSkinPatches ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.darkSkinPatches}
              onChange={(e) => onChange({ darkSkinPatches: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Velvety Darkened Skin Patches (Acanthosis)</div>
              <div className="text-[11px] text-slate-400">Darkened or thickened skin creases on the neck, armpits, or knuckles indicating hyperinsulinemia.</div>
            </div>
          </label>

          {/* Joint Limitations */}
          <label className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
            input.jointPainLimitation ? 'bg-amber-500/10 border-amber-500/40 text-amber-100' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={input.jointPainLimitation}
              onChange={(e) => onChange({ jointPainLimitation: e.target.checked })}
              className="mt-1 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <div>
              <div className="text-xs font-semibold text-white">Joint Ache or Weight-Bearing Mobility Limitations</div>
              <div className="text-[11px] text-slate-400">Knee, hip, or lower back pain that limits walking, climbing stairs, or daily activities.</div>
            </div>
          </label>

        </div>
      </div>
    </div>
  );
};
