import React from 'react';
import { AssessmentInput } from '../../types/assessment';
import { ShieldCheck, Stethoscope, DollarSign, FileCheck, CheckCircle2 } from 'lucide-react';

interface Props {
  input: AssessmentInput;
  onChange: (updated: Partial<AssessmentInput>) => void;
}

export const StepCareAccess: React.FC<Props> = ({ input, onChange }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 p-6 rounded-2xl border border-emerald-500/20">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          Care Access &amp; Insurance Readiness
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Obesity is a chronic disease requiring continuous medical management. Access to therapies (GLP-1s, bariatric care, dietitians) often depends on navigating insurance rules and cost structures.
        </p>
      </div>

      {/* Care Team & Insurance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Care Team Status */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-emerald-400" />
            Current Care Team
          </h3>

          <label className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
            input.hasPCP ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <span className="text-xs font-medium">Has Primary Care Physician (PCP)</span>
            <input
              type="checkbox"
              checked={input.hasPCP}
              onChange={(e) => onChange({ hasPCP: e.target.checked })}
              className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
            input.hasObesitySpecialist ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <span className="text-xs font-medium">Has Board-Certified Obesity Specialist</span>
            <input
              type="checkbox"
              checked={input.hasObesitySpecialist}
              onChange={(e) => onChange({ hasObesitySpecialist: e.target.checked })}
              className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>
        </div>

        {/* Insurance Coverage Type */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            Primary Insurance Type
          </h3>

          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'commercial', label: 'Commercial / Employer' },
              { id: 'medicare', label: 'Medicare' },
              { id: 'medicaid', label: 'Medicaid' },
              { id: 'uninsured', label: 'Uninsured / Self-Pay' }
            ].map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ insuranceType: item.id as AssessmentInput['insuranceType'] })}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-left ${
                  input.insuranceType === item.id
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
            input.hadPriorAuthDenial ? 'bg-amber-500/10 border-amber-500/40 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <span className="text-xs font-medium">Has Experienced Prior Authorization Denial</span>
            <input
              type="checkbox"
              checked={input.hadPriorAuthDenial}
              onChange={(e) => onChange({ hadPriorAuthDenial: e.target.checked })}
              className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>
        </div>

      </div>

      {/* Treatment Modality Interest & Out of Pocket Budget */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-semibold text-white">Treatment Modality Interest &amp; Budget Comfort</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          <label className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer ${
            input.interestedInGLP1 ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <input
              type="checkbox"
              checked={input.interestedInGLP1}
              onChange={(e) => onChange({ interestedInGLP1: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-semibold">FDA GLP-1 / GIP Medications</span>
          </label>

          <label className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer ${
            input.interestedInBariatric ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <input
              type="checkbox"
              checked={input.interestedInBariatric}
              onChange={(e) => onChange({ interestedInBariatric: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-semibold">Bariatric / Metabolic Surgery</span>
          </label>

          <label className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer ${
            input.interestedInDietitian ? 'bg-teal-500/10 border-teal-500/40 text-teal-200' : 'bg-slate-950 border-slate-800 text-slate-400'
          }`}>
            <input
              type="checkbox"
              checked={input.interestedInDietitian}
              onChange={(e) => onChange({ interestedInDietitian: e.target.checked })}
              className="rounded border-slate-700 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-xs font-semibold">Registered Dietitian Care</span>
          </label>

        </div>

        <div className="pt-2">
          <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            Comfortable Monthly Out-of-Pocket Budget for Care &amp; Medications
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['<$50', '$50-$150', '$150-$300', '$300+'] as const).map(b => (
              <button
                key={b}
                type="button"
                onClick={() => onChange({ monthlyOutofPocketBudget: b })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  input.monthlyOutofPocketBudget === b
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {b} / mo
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
