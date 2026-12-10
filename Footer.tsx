import React from 'react';
import { Activity, ShieldCheck, Heart, Lock, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        
        {/* Branding & Mission */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">BeyondScale</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            A stigma-free, evidence-informed assessment platform addressing the blindspots of traditional weight measurement: unscreened airway & liver risks, set-point regain biology, muscle preservation, and ongoing care access.
          </p>
        </div>

        {/* Clinical Framework & Blindspots addressed */}
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
          <h4 className="text-xs uppercase font-bold tracking-wider text-teal-300 mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Informed By Clinical Blindspots
          </h4>
          <ul className="text-xs space-y-1.5 text-slate-300">
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              Sleep apnea, fatigue & fatty liver unscreened on scale alone
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              BMI combined with Edmonton Obesity Staging (EOSS)
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              Weight regain framed as evolutionary biology, not fault
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              Muscle loss vs visceral fat differentiation
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              Insurance, prior-auth & ongoing care navigation
            </li>
          </ul>
        </div>

        {/* Privacy & Disclaimer */}
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
          <h4 className="text-xs uppercase font-bold tracking-wider text-teal-300 mb-2 flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-emerald-400" />
            100% Private Client-Side Processing
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-3">
            All assessment responses are evaluated locally in your browser session. No personal health information (PHI) is transmitted or stored on external servers.
          </p>
          <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded text-[11px] text-amber-200">
            <strong>Medical Disclaimer:</strong> This app provides educational risk screening informed by STOP-BANG, EOSS, and metabolic guidelines. It does not provide medical diagnoses. Always consult a licensed healthcare professional.
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          © {new Date().getFullYear()} BeyondScale Health. Designed for empathetic, comprehensive obesity care.
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for empathetic medicine
          </span>
        </div>
      </div>
    </footer>
  );
};
