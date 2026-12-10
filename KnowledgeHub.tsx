import React, { useState } from 'react';
import { EDUCATIONAL_TOPICS, MYTH_FACTS } from '../../data/educationalContent';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Dna, 
  Moon, 
  Activity, 
  ShieldCheck, 
  Zap, 
  DollarSign,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const KnowledgeHub: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('biology-of-regain');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, boolean>>({});
  const [showExplanations, setShowExplanations] = useState<Record<number, boolean>>({});

  const activeTopic = EDUCATIONAL_TOPICS.find(t => t.id === selectedTopicId) || EDUCATIONAL_TOPICS[0];

  const categoryIcons: Record<string, React.ReactNode> = {
    biology: <Dna className="w-4 h-4 text-rose-400" />,
    'warning-signs': <Moon className="w-4 h-4 text-indigo-400" />,
    metrics: <ShieldCheck className="w-4 h-4 text-teal-400" />,
    access: <DollarSign className="w-4 h-4 text-emerald-400" />
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      
      {/* Knowledge Hub Header */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950/60 to-slate-900 p-6 sm:p-8 rounded-3xl border border-teal-500/30 shadow-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-semibold mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          Evidence-Based Health Library
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Science &amp; Blindspots Knowledge Hub
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          Deepen your understanding of obesity as a biological chronic condition. Explore articles and test your knowledge with our Myth vs Fact Quiz.
        </p>
      </div>

      {/* Main Grid: Topic Selector + Article Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Article Selector Column */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Educational Deep-Dives
          </h3>
          <div className="space-y-2">
            {EDUCATIONAL_TOPICS.map((topic) => {
              const isSelected = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-teal-600/20 border-teal-500 text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-2 text-xs font-bold">
                      {categoryIcons[topic.category]}
                      {topic.category.toUpperCase()}
                    </span>
                    <span className="text-[10px] text-slate-400">{topic.readTime}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white mb-1">{topic.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{topic.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Article Viewer */}
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400 block mb-1">
              {activeTopic.category} • {activeTopic.readTime}
            </span>
            <h2 className="text-2xl font-extrabold text-white mb-2">{activeTopic.title}</h2>
            <p className="text-sm font-semibold text-slate-300">{activeTopic.subtitle}</p>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
            <strong className="text-white block mb-1 text-sm">Key Takeaway Summary:</strong>
            {activeTopic.summary}
          </div>

          {/* Bullet Key Points */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300">Core Clinical Findings</h4>
            <div className="space-y-2">
              {activeTopic.keyPoints.map((point, idx) => (
                <div key={idx} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1.5"></span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Article Sections */}
          <div className="space-y-6 pt-2">
            {activeTopic.contentSections.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-bold text-base text-white">{sec.heading}</h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {sec.body}
                </p>
                {sec.highlightBox && (
                  <div className="p-3.5 bg-teal-500/10 border border-teal-500/30 rounded-xl text-xs text-teal-200 font-medium">
                    {sec.highlightBox}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Myth vs Fact Interactive Quiz Section */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
          <HelpCircle className="w-4 h-4" />
          Interactive Knowledge Check
        </div>
        <h2 className="text-xl font-extrabold text-white">
          Common Obesity Myths vs Biological Facts
        </h2>

        <div className="space-y-4">
          {MYTH_FACTS.map((item, idx) => {
            const isExpanded = showExplanations[idx];
            return (
              <div key={idx} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-extrabold uppercase shrink-0 mt-0.5">
                    MYTH
                  </span>
                  <p className="text-sm font-bold text-white leading-relaxed">
                    &quot;{item.myth}&quot;
                  </p>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-850">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase shrink-0 mt-0.5">
                    FACT
                  </span>
                  <p className="text-xs font-medium text-emerald-200 leading-relaxed">
                    {item.fact}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowExplanations(prev => ({ ...prev, [idx]: !prev[idx] }))}
                    className="text-xs text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Biological Explanation' : 'Read Biological Explanation'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isExpanded && (
                    <p className="mt-2 text-xs text-slate-400 bg-slate-900 p-3 rounded-xl border border-slate-800 leading-relaxed">
                      {item.explanation}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
