import React from 'react';
import { ShieldAlert, DollarSign, FileCheck, HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  readinessScore: number;
  insuranceType: string;
  hadPriorAuthDenial: boolean;
}

export const CareAccessPlaybook: React.FC<Props> = ({
  readinessScore,
  insuranceType,
  hadPriorAuthDenial
}) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            <ShieldAlert className="w-4 h-4" />
            Care Access &amp; Coverage Playbook
          </div>
          <h3 className="text-xl font-extrabold text-white">
            Navigating Insurance, Prior Auths &amp; Ongoing Care
          </h3>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 shrink-0">
          <span>Readiness Score: {readinessScore}/100</span>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">
        Because obesity is a chronic biological disease, treatments (like GLP-1/GIP receptor agonists or bariatric surgery) require long-term care management. Here is your step-by-step navigation strategy.
      </p>

      {/* Prior Authorization Strategy Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Step 1: Comorbidity Documentation
          </div>
          <h4 className="font-bold text-sm text-white">Document Medical Necessity</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Insurance plans usually require documented presence of BMI &gt;30 (or BMI &gt;27 with at least one comorbidity like hypertension, sleep apnea, or MASLD).
          </p>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Step 2: Supervised History
          </div>
          <h4 className="font-bold text-sm text-white">6-Month Lifestyle Attempt</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ensure your doctor includes notes confirming at least 3-6 months of medically supervised nutrition or lifestyle modification attempts in your chart.
          </p>
        </div>

        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Step 3: Appeal Denials
          </div>
          <h4 className="font-bold text-sm text-white">Formal Reconsideration</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            If initially denied, file a formal Level 1 Appeal. Over 40% of initial prior authorization rejections are overturned upon physician appeal with clinical references.
          </p>
        </div>

      </div>

      {/* Financial Assistance Options */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
        <h4 className="font-bold text-sm text-white flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          Cost Reduction &amp; Savings Card Checklist
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Manufacturer Savings Cards</strong>
            Official copay savings programs (e.g., Zepbound, Wegovy savings cards) can reduce out-of-pocket costs to $25–$50/month for covered commercial plans.
          </div>
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Patient Assistance Programs (PAP)</strong>
            For qualifying low-income or uninsured individuals, pharmaceutical PAPs provide free or reduced-cost medication directly.
          </div>
        </div>
      </div>

    </div>
  );
};
