import React, { useState } from 'react';
import { AssessmentInput, AssessmentResult } from '../../types/assessment';
import { calculateAssessment, DEMO_PRESETS } from '../../utils/assessmentCalculator';
import { StepPhysicalMetabolic } from './StepPhysicalMetabolic';
import { StepLifestyleHormones } from './StepLifestyleHormones';
import { StepMedications } from './StepMedications';
import { StepRegainBiology } from './StepRegainBiology';
import { StepCareAccess } from './StepCareAccess';
import confetti from 'canvas-confetti';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  RotateCcw,
  Activity,
  Layers
} from 'lucide-react';

interface Props {
  initialInput?: AssessmentInput;
  onComplete: (result: AssessmentResult, input: AssessmentInput) => void;
}

const DEFAULT_INPUT: AssessmentInput = {
  age: 42,
  sex: 'female',
  heightFt: 5,
  heightIn: 5,
  heightCm: 165,
  useMetric: false,
  weightLbs: 215,
  weightKg: 97.5,
  waistIn: 39,
  waistCm: 99,
  neckIn: 15.5,
  neckCm: 39.3,
  loudSnoring: true,
  daytimeFatigue: true,
  gaspingWaking: false,
  morningHeadaches: true,
  highBloodPressure: true,
  ruqDiscomfort: true,
  darkSkinPatches: false,
  persistentExhaustion: true,
  jointPainLimitation: true,
  sleepHours: 5.5,
  sleepQuality: 'poor',
  shiftWork: false,
  stressLevel: 8,
  emotionalEatingFreq: 'frequent',
  selectedMedicationIds: ['beta_blockers', 'ssri_paroxetine'],
  familyDiabetes: true,
  familyHeartDisease: true,
  familyFattyLiver: true,
  familySevereObesity: false,
  familyPCOSOrThyroid: false,
  dietCyclesCount: 5,
  weightRegainCount: 4,
  rapidWeightLossWithoutResistance: true,
  experiencedMuscleLoss: true,
  extremeHungerAfterDiets: true,
  experiencedStigmaOrShame: true,
  hasPCP: true,
  hasObesitySpecialist: false,
  insuranceType: 'commercial',
  interestedInGLP1: true,
  interestedInBariatric: false,
  interestedInDietitian: true,
  hadPriorAuthDenial: true,
  monthlyOutofPocketBudget: '$50-$150'
};

export const AssessmentContainer: React.FC<Props> = ({ initialInput, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [input, setInput] = useState<AssessmentInput>(initialInput || DEFAULT_INPUT);

  const totalSteps = 5;

  const handleInputChange = (updated: Partial<AssessmentInput>) => {
    setInput(prev => ({ ...prev, ...updated }));
  };

  const handleLoadPreset = (presetInput: AssessmentInput) => {
    setInput(presetInput);
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Complete
      const result = calculateAssessment(input);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore if confetti fails
      }
      onComplete(result, input);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stepTitles = [
    '1. Physical & Warning Signs',
    '2. Sleep & Stress',
    '3. Medication Review',
    '4. Regain Biology',
    '5. Care Access & Insurance'
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Hero Banner & Presets */}
      <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Health Assessment
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Beyond Scale Weight
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Unscreened airway and liver risks, set-point regain biology, muscle preservation, and care coverage navigation.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-col gap-2 shrink-0">
          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-teal-400" />
            Quick Test-Drive Presets:
          </span>
          <div className="flex flex-wrap gap-2">
            {DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLoadPreset(preset.input)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-teal-500/30 text-teal-300 text-xs font-medium transition-all hover:scale-105 shadow-sm text-left"
                title={preset.subtitle}
              >
                {preset.name.split(':')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Stepper Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
            Step {currentStep} of {totalSteps}: {stepTitles[currentStep - 1]}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            {Math.round((currentStep / totalSteps) * 100)}% Complete
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400 transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          ></div>
        </div>

        {/* Step Indicator Pills */}
        <div className="hidden sm:grid grid-cols-5 gap-2 mt-3 text-[11px] text-center">
          {stepTitles.map((title, idx) => {
            const stepNum = idx + 1;
            const isActive = currentStep === stepNum;
            const isCompleted = currentStep > stepNum;
            return (
              <div
                key={title}
                onClick={() => setCurrentStep(stepNum)}
                className={`py-1.5 px-2 rounded-lg cursor-pointer transition-all border ${
                  isActive
                    ? 'bg-teal-600/20 border-teal-500 text-teal-300 font-bold'
                    : isCompleted
                    ? 'bg-slate-900 border-slate-800 text-slate-300'
                    : 'bg-slate-950 border-slate-900 text-slate-600'
                }`}
              >
                {isCompleted ? '✓ ' : ''}{title.split(' ')[1]}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Form Body */}
      <div className="bg-slate-950/80 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-md mb-8">
        {currentStep === 1 && (
          <StepPhysicalMetabolic input={input} onChange={handleInputChange} />
        )}
        {currentStep === 2 && (
          <StepLifestyleHormones input={input} onChange={handleInputChange} />
        )}
        {currentStep === 3 && (
          <StepMedications input={input} onChange={handleInputChange} />
        )}
        {currentStep === 4 && (
          <StepRegainBiology input={input} onChange={handleInputChange} />
        )}
        {currentStep === 5 && (
          <StepCareAccess input={input} onChange={handleInputChange} />
        )}
      </div>

      {/* Form Navigation Controls */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          disabled={currentStep === 1}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
            currentStep === 1
              ? 'opacity-0 cursor-not-allowed'
              : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Step</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 shadow-lg shadow-teal-500/20 transition-all hover:scale-105"
        >
          <span>{currentStep === totalSteps ? 'Generate BeyondScale Report' : 'Continue'}</span>
          {currentStep === totalSteps ? (
            <Sparkles className="w-4 h-4 fill-slate-950" />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </div>

    </div>
  );
};
