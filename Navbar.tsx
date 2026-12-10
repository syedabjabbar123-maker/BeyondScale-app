import React from 'react';
import { 
  Activity, 
  FileText, 
  Sliders, 
  BookOpen, 
  ShieldAlert, 
  RotateCcw,
  Sparkles,
  Printer
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'assessment' | 'report' | 'tools' | 'knowledge' | 'insurance';
  setActiveTab: (tab: 'assessment' | 'report' | 'tools' | 'knowledge' | 'insurance') => void;
  hasReport: boolean;
  onResetAssessment: () => void;
  onOpenPrintModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  hasReport,
  onResetAssessment,
  onOpenPrintModal
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab(hasReport ? 'report' : 'assessment')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-white group-hover:text-teal-300 transition-colors">
                  BeyondScale
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  Health Assessment
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Whole-Person Obesity Science & Care Navigator
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-850 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('assessment')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'assessment'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Assessment</span>
            </button>

            <button
              onClick={() => setActiveTab('report')}
              disabled={!hasReport}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all relative ${
                activeTab === 'report'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : hasReport
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'text-slate-600 cursor-not-allowed'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>My Report</span>
              {hasReport && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('tools')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'tools'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Interactive Simulators</span>
            </button>

            <button
              onClick={() => setActiveTab('knowledge')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'knowledge'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Science & Myths</span>
            </button>

            <button
              onClick={() => setActiveTab('insurance')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'insurance'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Care Access & Insurance</span>
            </button>
          </nav>

          {/* Actions right */}
          <div className="flex items-center gap-2">
            {hasReport && onOpenPrintModal && (
              <button
                onClick={onOpenPrintModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 transition-all hover:scale-105"
                title="Print or export Clinical Brief for your doctor"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print Brief</span>
              </button>
            )}

            {hasReport && (
              <button
                onClick={onResetAssessment}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                title="Start a new assessment"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Retake</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav sub-bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-950 px-2 py-2 border-t border-slate-800 text-xs">
        <button
          onClick={() => setActiveTab('assessment')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'assessment' ? 'text-teal-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Assess</span>
        </button>

        <button
          onClick={() => setActiveTab('report')}
          disabled={!hasReport}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded relative ${
            activeTab === 'report' ? 'text-teal-400 font-semibold' : hasReport ? 'text-slate-400' : 'text-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Report</span>
          {hasReport && <span className="absolute top-1 right-2 w-1.5 h-1.5 bg-teal-400 rounded-full"></span>}
        </button>

        <button
          onClick={() => setActiveTab('tools')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'tools' ? 'text-teal-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Tools</span>
        </button>

        <button
          onClick={() => setActiveTab('knowledge')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'knowledge' ? 'text-teal-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Science</span>
        </button>

        <button
          onClick={() => setActiveTab('insurance')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'insurance' ? 'text-teal-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Access</span>
        </button>
      </div>
    </header>
  );
};
