import React, { useState } from 'react';
import { Dna, RefreshCw, Flame, Brain, ShieldAlert, ChevronRight } from 'lucide-react';

interface Props {
  regainScore: number;
  regainLevel: string;
  weightRegainCount: number;
  dietCyclesCount: number;
}

export const BiologicalRegainExplainer: React.FC<Props> = ({
  regainScore,
  regainLevel,
  weightRegainCount,
  dietCyclesCount
}) => {
  const [activeTab, setActiveTab] = useState<'hormones' | 'metabolism' | 'setpoint'>('hormones');

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 mb-1">
            <Dna className="w-4 h-4" />
            Biological Defense Reality
          </div>
          <h3 className="text-xl font-extrabold text-white">
            Why Weight Regain Is Biology, Not Willpower Failure
          </h3>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2 shrink-0">
          <ShieldAlert className="w-4 h-4" />
          <span>Biological Set-Point Defense: {regainLevel}</span>
        </div>
      </div>

      {/* Explainer intro text */}
      <p className="text-sm text-slate-300 leading-relaxed">
        You reported <strong className="text-white">{dietCyclesCount} diet attempts</strong> and <strong className="text-white">{weightRegainCount} regain cycles</strong>. Clinical trials prove that caloric restriction activates an ancient survival program in the brain&apos;s hypothalamus that compels food seeking and reduces metabolic expenditure.
      </p>

      {/* Interactive Hormonal Diagram Tabs */}
      <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('hormones')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'hormones' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            1. Hormonal Surge (Ghrelin &amp; Leptin)
          </button>
          <button
            onClick={() => setActiveTab('metabolism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'metabolism' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            2. Metabolic Slowdown (RMR Drop)
          </button>
          <button
            onClick={() => setActiveTab('setpoint')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'setpoint' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            3. The Hypothalamic Thermostat
          </button>
        </div>

        {activeTab === 'hormones' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 bg-slate-900 rounded-xl border border-rose-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-rose-300">Ghrelin (Hunger Signal)</span>
                  <span className="text-xs font-extrabold text-rose-400">↑ 24% SURGE</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ghrelin secreted by the stomach spikes dramatically after weight loss and remains elevated for over 12 months, triggering obsessive thoughts about calorie-dense food.
                </p>
              </div>

              <div className="p-4 bg-slate-900 rounded-xl border border-rose-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-rose-300">Leptin (Satiety Signal)</span>
                  <span className="text-xs font-extrabold text-rose-400">↓ 60% PLUMMET</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Leptin produced by adipose tissue drops rapidly. The brain interprets low leptin as starvation, turning off fullness cues after normal meals.
                </p>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'metabolism' && (
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              Adaptive Thermogenesis (Metabolic Adaptation)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When weight is lost, muscle tissue becomes up to 20% more energy-efficient. Resting Metabolic Rate (RMR) drops by an extra 200–500 calories/day below what is expected for the new lower body weight.
            </p>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200">
              <strong>Clinical Fact:</strong> In long-term weight loss follow-up studies, participants who maintained weight loss continued to burn ~500 fewer calories per day than individuals of the same weight who never lost weight.
            </div>
          </div>
        )}

        {activeTab === 'setpoint' && (
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-teal-400" />
              The Central Nervous System Thermostat
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The brain defends a biological weight set-point. Effective chronic treatments (such as GLP-1/GIP agonists or bariatric metabolic therapy) lower this central thermostat setting in the hypothalamus rather than relying on unsustainable caloric starvation.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
