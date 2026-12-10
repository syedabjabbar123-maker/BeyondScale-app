import React, { useState } from 'react';
import { COMMON_MEDICATIONS } from '../../data/medications';
import { 
  Sliders, 
  Dna, 
  Pill, 
  ShieldCheck, 
  Flame, 
  Zap, 
  Search, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  TrendingDown,
  TrendingUp
} from 'lucide-react';

export const ToolsHub: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'setpoint' | 'bodycomp' | 'medchecker' | 'pa_assistant'>('bodycomp');

  // Simulator 1 State: Set point
  const [weightLossPercent, setWeightLossPercent] = useState<number>(10);

  // Simulator 2 State: Body Composition
  const [lossStrategy, setDietStrategy] = useState<'crash' | 'balanced' | 'comprehensive'>('balanced');
  const [targetPounds, setTargetPounds] = useState<number>(30);

  // Simulator 3 State: Med Checker
  const [medQuery, setMedQuery] = useState('');

  // Calculations for Set point simulator
  const ghrelinSurgePercent = Math.min(30, Math.round(weightLossPercent * 1.8));
  const leptinDropPercent = Math.min(80, Math.round(weightLossPercent * 4.2));
  const rmrDropCalories = Math.round(weightLossPercent * 25);

  // Calculations for Body Comp simulator
  let muscleLossPct = 35; // default crash
  let visceralFatLossPct = 25;
  let metabolicDrop = 320;

  if (lossStrategy === 'balanced') {
    muscleLossPct = 15;
    visceralFatLossPct = 50;
    metabolicDrop = 140;
  } else if (lossStrategy === 'comprehensive') {
    muscleLossPct = 5;
    visceralFatLossPct = 75;
    metabolicDrop = 40;
  }

  const musclePoundsLost = Math.round(targetPounds * (muscleLossPct / 100));
  const fatPoundsLost = targetPounds - musclePoundsLost;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      {/* Tools Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold mb-2">
          <Sliders className="w-3.5 h-3.5" />
          Interactive Simulators &amp; Explorers
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Explore Whole-Person Obesity Science
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          Experiment with set-point biology parameters, body composition muscle preservation models, prescription medication effects, and prior authorization checklists.
        </p>

        {/* Tool Switcher Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          {[
            { id: 'bodycomp', label: '🏋️ Muscle vs Fat Loss Simulator' },
            { id: 'setpoint', label: '🧬 Set-Point Biology Explorer' },
            { id: 'medchecker', label: '💊 Prescription Medication Screener' },
            { id: 'pa_assistant', label: '🛡️ Insurance Prior Auth Assistant' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id as typeof activeTool)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                activeTool === t.id
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg scale-105'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tool 1: Body Composition & Muscle Preservation Simulator */}
      {activeTool === 'bodycomp' && (
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
            <Zap className="w-4 h-4" />
            Body Composition Model
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Scale Loss vs Skeletal Muscle Retention Simulator
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Scale weight alone does not differentiate muscle loss from visceral fat reduction. Compare how different approaches impact skeletal muscle, visceral fat, and resting metabolic rate.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Controls */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-2">
                  Target Total Weight Reduced: <span className="text-teal-300">{targetPounds} lbs</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={targetPounds}
                  onChange={(e) => setTargetPounds(parseInt(e.target.value))}
                  className="w-full accent-teal-500 bg-slate-900 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-2">
                  Care &amp; Lifestyle Strategy Approach:
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'crash', title: 'Crash Calorie Cut Alone', sub: 'High restriction, low protein, no resistance exercise' },
                    { id: 'balanced', title: 'Caloric Deficit + High Protein & Strength', sub: '1.2g+ protein/kg + resistance training 3x/week' },
                    { id: 'comprehensive', title: 'Medical Therapy + Muscle Preservation', sub: 'GLP-1/GIP or medical nutrition + protein + strength training' }
                  ].map(s => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setDietStrategy(s.id as typeof lossStrategy)}
                      className={`w-full p-3 rounded-xl border text-left transition-all ${
                        lossStrategy === s.id
                          ? 'bg-teal-600/20 border-teal-500 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{s.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{s.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Output */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white mb-3">Predicted Body Composition Results:</h3>

                <div className="space-y-3">
                  {/* Fat Loss Bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-semibold">Body Fat Lost:</span>
                      <span className="font-extrabold text-emerald-400">{fatPoundsLost} lbs ({100 - muscleLossPct}%)</span>
                    </div>
                    <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${100 - muscleLossPct}%` }}></div>
                    </div>
                  </div>

                  {/* Muscle Loss Bar */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-semibold">Lean Muscle Lost (Sarcopenia Risk):</span>
                      <span className={`font-extrabold ${muscleLossPct > 20 ? 'text-amber-400' : 'text-teal-300'}`}>
                        {musclePoundsLost} lbs ({muscleLossPct}%)
                      </span>
                    </div>
                    <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className={`h-full transition-all duration-300 ${muscleLossPct > 20 ? 'bg-amber-500' : 'bg-teal-400'}`} style={{ width: `${muscleLossPct}%` }}></div>
                    </div>
                  </div>

                  {/* RMR Impact */}
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs flex items-center justify-between mt-2">
                    <span className="text-slate-400">Resting Metabolic Rate (RMR) Drop:</span>
                    <span className={`font-extrabold ${metabolicDrop > 200 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      -{metabolicDrop} kcal/day
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-xl border border-teal-500/30 text-[11px] text-teal-200 leading-relaxed">
                <strong>Preserving Muscle Is Vital:</strong> Skeletal muscle disposes of 80%+ of post-meal blood glucose. Protecting muscle mass maintains high insulin sensitivity and prevents metabolic slowdown during weight management.
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tool 2: Biological Set-Point Explorer */}
      {activeTool === 'setpoint' && (
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
            <Dna className="w-4 h-4" />
            Hypothalamic Counter-Attack Simulator
          </div>
          <h2 className="text-xl font-extrabold text-white">
            The Hormonal Set-Point Counter-Attack Explorer
          </h2>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-300 block">
              Simulated Weight Loss Percentage: <span className="text-rose-400 text-sm font-extrabold">{weightLossPercent}%</span>
            </label>
            <input
              type="range"
              min="2"
              max="25"
              value={weightLossPercent}
              onChange={(e) => setWeightLossPercent(parseInt(e.target.value))}
              className="w-full accent-rose-500 bg-slate-950 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Ghrelin (Hunger Hormone)</span>
              <div className="text-2xl font-extrabold text-rose-400">+{ghrelinSurgePercent}% Surge</div>
              <p className="text-[11px] text-slate-400">Drives intense, persistent food cravings to force calorie intake.</p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Leptin (Satiety Hormone)</span>
              <div className="text-2xl font-extrabold text-rose-400">-{leptinDropPercent}% Drop</div>
              <p className="text-[11px] text-slate-400">Brain loses satiety signaling, making meals feel unfulfilling.</p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] font-bold uppercase text-slate-400">Resting Metabolism</span>
              <div className="text-2xl font-extrabold text-rose-400">-{rmrDropCalories} kcal/day</div>
              <p className="text-[11px] text-slate-400">Evolutionary energy conservation slows cellular mitochondria.</p>
            </div>

          </div>
        </div>
      )}

      {/* Tool 3: Medication Checker */}
      {activeTool === 'medchecker' && (
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Pill className="w-4 h-4" />
            Prescription Weight-Impact Database
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Searchable Medication Weight Effect Directory
          </h2>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search medication name or brand..."
              value={medQuery}
              onChange={(e) => setMedQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {COMMON_MEDICATIONS.filter(m => m.name.toLowerCase().includes(medQuery.toLowerCase()) || m.brandNames.some(b => b.toLowerCase().includes(medQuery.toLowerCase()))).map(med => (
              <div key={med.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{med.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    med.weightEffect === 'weight-gain' ? 'bg-amber-500/20 text-amber-300' : 'bg-teal-500/20 text-teal-300'
                  }`}>
                    {med.weightEffect}
                  </span>
                </div>
                <p className="text-slate-400">{med.mechanism}</p>
                <div className="text-teal-300 pt-1"><strong>Doctor Alternative Note:</strong> {med.alternativeNotes}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tool 4: Prior Auth Assistant */}
      {activeTool === 'pa_assistant' && (
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            Prior Authorization Readiness Checklist
          </div>
          <h2 className="text-xl font-extrabold text-white">
            GLP-1 / Surgery Prior Authorization Checklist
          </h2>

          <div className="space-y-3">
            {[
              'Documented BMI >= 30 (or BMI >= 27 with hypertension, sleep apnea, or MASLD)',
              '6-month physician-supervised lifestyle modification notes in medical chart',
              'Laboratory panel within last 12 months (HbA1c, CMP liver enzymes, Lipid panel)',
              'Prior authorization submission specifying ICD-10 codes for metabolic comorbidities',
              'Prescribing physician agreement to file formal appeal if initially denied'
            ].map((step, idx) => (
              <div key={idx} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
