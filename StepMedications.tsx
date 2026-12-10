import React, { useState } from 'react';
import { AssessmentInput } from '../../types/assessment';
import { COMMON_MEDICATIONS } from '../../data/medications';
import { Pill, Search, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

interface Props {
  input: AssessmentInput;
  onChange: (updated: Partial<AssessmentInput>) => void;
}

export const StepMedications: React.FC<Props> = ({ input, onChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(COMMON_MEDICATIONS.map(m => m.category)))];

  const filteredMeds = COMMON_MEDICATIONS.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.brandNames.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || med.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const toggleMedication = (id: string) => {
    const current = [...input.selectedMedicationIds];
    const index = current.indexOf(id);
    if (index >= 0) {
      current.splice(index, 1);
    } else {
      current.push(id);
    }
    onChange({ selectedMedicationIds: current });
  };

  const selectedList = COMMON_MEDICATIONS.filter(m => input.selectedMedicationIds.includes(m.id));
  const gainMeds = selectedList.filter(m => m.weightEffect === 'weight-gain');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 p-6 rounded-2xl border border-amber-500/20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Pill className="w-6 h-6 text-amber-400" />
          Medication Review &amp; Weight Impact
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Over 25 common prescription medications (beta-blockers, antidepressants, diabetes drugs, steroids) can slow resting metabolic rate or trigger appetite spikes.
        </p>
      </div>

      {/* Selected Medications Summary Banner */}
      {input.selectedMedicationIds.length > 0 && (
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Selected ({input.selectedMedicationIds.length})
            </span>
            {gainMeds.length > 0 && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                {gainMeds.length} potential weight-gaining med(s)
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedList.map(med => (
              <span
                key={med.id}
                onClick={() => toggleMedication(med.id)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium flex items-center gap-2 cursor-pointer transition-all ${
                  med.weightEffect === 'weight-gain'
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 hover:bg-amber-500/30'
                    : 'bg-teal-500/15 border-teal-500/40 text-teal-200 hover:bg-teal-500/30'
                }`}
              >
                <span>{med.name.split(' ')[0]}</span>
                <span className="text-slate-400 text-[10px]">✕</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search medication name or brand (e.g., Metoprolol, Zoloft, Prednisone)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-300 focus:outline-none focus:border-amber-500"
        >
          {categories.map(c => (
            <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>
          ))}
        </select>
      </div>

      {/* Medication Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMeds.map(med => {
          const isSelected = input.selectedMedicationIds.includes(med.id);
          return (
            <div
              key={med.id}
              onClick={() => toggleMedication(med.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? med.weightEffect === 'weight-gain'
                    ? 'bg-amber-950/30 border-amber-500/60 text-white shadow-md'
                    : 'bg-teal-950/30 border-teal-500/60 text-white shadow-md'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold text-sm text-white flex items-center gap-2">
                    {med.name}
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-teal-400" />}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Brands: {med.brandNames.join(', ')}
                  </div>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  med.weightEffect === 'weight-gain'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : med.weightEffect === 'weight-loss'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-300'
                }`}>
                  {med.weightEffect === 'weight-gain' ? 'May Increase Weight' : med.weightEffect === 'weight-loss' ? 'Weight Loss Favorable' : 'Neutral'}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-2">
                {med.mechanism}
              </p>
              {isSelected && med.alternativeNotes && (
                <div className="text-[11px] p-2 bg-slate-950 rounded-lg text-slate-300 border border-slate-800 flex items-start gap-1.5 mt-2">
                  <Info className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span><strong>Discussion Tip:</strong> {med.alternativeNotes}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
