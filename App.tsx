import React, { useState, useEffect } from 'react';
import { AssessmentInput, AssessmentResult } from './types/assessment';
import { calculateAssessment } from './utils/assessmentCalculator';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AssessmentContainer } from './components/Assessment/AssessmentContainer';
import { ReportView } from './components/Report/ReportView';
import { ToolsHub } from './components/InteractiveTools/ToolsHub';
import { KnowledgeHub } from './components/Knowledge/KnowledgeHub';
import { CareAccessPlaybook } from './components/Report/CareAccessPlaybook';
import { PrintModal } from './components/PrintModal';

const LOCAL_STORAGE_KEY_INPUT = 'beyondscale_assessment_input_v1';
const LOCAL_STORAGE_KEY_RESULT = 'beyondscale_assessment_result_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<'assessment' | 'report' | 'tools' | 'knowledge' | 'insurance'>('assessment');
  const [inputData, setInputData] = useState<AssessmentInput | null>(null);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [showPrintModal, setShowPrintModal] = useState<boolean>(false);

  // Initialize from LocalStorage on mount
  useEffect(() => {
    try {
      const savedInput = localStorage.getItem(LOCAL_STORAGE_KEY_INPUT);
      const savedResult = localStorage.getItem(LOCAL_STORAGE_KEY_RESULT);

      if (savedInput && savedResult) {
        const parsedInput = JSON.parse(savedInput);
        const parsedResult = JSON.parse(savedResult);
        setInputData(parsedInput);
        setAssessmentResult(parsedResult);
      }
    } catch (e) {
      console.warn('Could not load saved assessment state', e);
    }
  }, []);

  const handleAssessmentComplete = (result: AssessmentResult, input: AssessmentInput) => {
    setInputData(input);
    setAssessmentResult(result);
    setActiveTab('report');

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_INPUT, JSON.stringify(input));
      localStorage.setItem(LOCAL_STORAGE_KEY_RESULT, JSON.stringify(result));
    } catch (e) {
      console.warn('Could not save assessment state', e);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAssessment = () => {
    if (window.confirm('Are you sure you want to retake the assessment? Your current responses will be reset.')) {
      setAssessmentResult(null);
      setActiveTab('assessment');
      localStorage.removeItem(LOCAL_STORAGE_KEY_RESULT);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* Top Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasReport={!!assessmentResult}
        onResetAssessment={handleResetAssessment}
        onOpenPrintModal={() => setShowPrintModal(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'assessment' && (
          <AssessmentContainer
            initialInput={inputData || undefined}
            onComplete={handleAssessmentComplete}
          />
        )}

        {activeTab === 'report' && assessmentResult && inputData && (
          <ReportView
            result={assessmentResult}
            input={inputData}
            onRetake={handleResetAssessment}
            onOpenPrintModal={() => setShowPrintModal(true)}
          />
        )}

        {activeTab === 'tools' && (
          <ToolsHub />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeHub />
        )}

        {activeTab === 'insurance' && (
          <div className="max-w-5xl mx-auto px-4 py-8">
            <CareAccessPlaybook
              readinessScore={assessmentResult ? assessmentResult.insuranceReadinessScore : 50}
              insuranceType={inputData ? inputData.insuranceType : 'commercial'}
              hadPriorAuthDenial={inputData ? inputData.hadPriorAuthDenial : false}
            />
          </div>
        )}
      </main>

      {/* Printable Clinical Brief Modal */}
      {showPrintModal && assessmentResult && inputData && (
        <PrintModal
          result={assessmentResult}
          input={inputData}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
