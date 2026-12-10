export type EOSSStage = 0 | 1 | 2 | 3 | 4;

export interface EOSSDetails {
  stage: EOSSStage;
  title: string;
  description: string;
  metabolicRisk: 'None' | 'Mild' | 'Moderate' | 'Severe' | 'End-Stage';
  physicalRisk: 'None' | 'Mild' | 'Moderate' | 'Severe' | 'End-Stage';
  mentalRisk: 'None' | 'Mild' | 'Moderate' | 'Severe' | 'End-Stage';
  actionRecommendation: string;
}

export interface MedicationItem {
  id: string;
  name: string;
  brandNames: string[];
  category: string;
  weightEffect: 'weight-gain' | 'weight-neutral' | 'weight-loss' | 'variable';
  mechanism: string;
  alternativeNotes: string;
}

export interface AssessmentInput {
  // Physical & Basic
  age: number;
  sex: 'female' | 'male' | 'other';
  heightFt: number;
  heightIn: number;
  heightCm: number;
  useMetric: boolean;
  weightLbs: number;
  weightKg: number;
  waistIn: number;
  waistCm: number;
  neckIn: number;
  neckCm: number;

  // Warning Signs & Unscreened Symptoms
  loudSnoring: boolean;
  daytimeFatigue: boolean;
  gaspingWaking: boolean;
  morningHeadaches: boolean;
  highBloodPressure: boolean;
  ruqDiscomfort: boolean; // Right upper quadrant / liver fullness
  darkSkinPatches: boolean; // Acanthosis nigricans sign of insulin resistance
  persistentExhaustion: boolean;
  jointPainLimitation: boolean;

  // Sleep & Lifestyle
  sleepHours: number;
  sleepQuality: 'poor' | 'fair' | 'good' | 'excellent';
  shiftWork: boolean;
  stressLevel: number; // 1 to 10
  emotionalEatingFreq: 'never' | 'sometimes' | 'frequent' | 'daily';

  // Medications
  selectedMedicationIds: string[];

  // Family History
  familyDiabetes: boolean;
  familyHeartDisease: boolean;
  familyFattyLiver: boolean;
  familySevereObesity: boolean;
  familyPCOSOrThyroid: boolean;

  // Weight Regain & Biology History
  dietCyclesCount: number; // number of major dieting attempts
  weightRegainCount: number; // times lost 15+ lbs and regained
  rapidWeightLossWithoutResistance: boolean;
  experiencedMuscleLoss: boolean;
  extremeHungerAfterDiets: boolean; // Ghrelin spike indicator
  experiencedStigmaOrShame: boolean;

  // Care Access & Insurance
  hasPCP: boolean;
  hasObesitySpecialist: boolean;
  insuranceType: 'commercial' | 'medicare' | 'medicaid' | 'uninsured' | 'other';
  interestedInGLP1: boolean;
  interestedInBariatric: boolean;
  interestedInDietitian: boolean;
  hadPriorAuthDenial: boolean;
  monthlyOutofPocketBudget: '<$50' | '$50-$150' | '$150-$300' | '$300+';
}

export interface WarningFlag {
  id: string;
  title: string;
  category: 'sleep' | 'liver' | 'medication' | 'muscle' | 'biology' | 'access';
  severity: 'high' | 'moderate' | 'info';
  summary: string;
  detailedReason: string;
  recommendedAction: string;
}

export interface AssessmentResult {
  bmi: number;
  bmiCategory: string;
  waistToHeightRatio: number;
  wthrRisk: string;
  eoss: EOSSDetails;

  // Risk Indexes (0 to 100)
  sleepApneaRiskScore: number;
  sleepApneaRiskLevel: 'Low' | 'Intermediate' | 'High';

  fattyLiverRiskScore: number;
  fattyLiverRiskLevel: 'Low' | 'Moderate' | 'High';

  muscleLossRiskScore: number;
  muscleLossRiskLevel: 'Low' | 'Moderate' | 'High';

  setPointRegainScore: number;
  setPointRegainLevel: 'Low' | 'Moderate' | 'High (Biological Defense Active)';

  medicationBurdenScore: number;

  insuranceReadinessScore: number;

  // Multi-dimensional Radar Scores (0 to 100 where higher is healthier)
  radarScores: {
    metabolicAirway: number;
    bodyComposition: number;
    hormonesSleep: number;
    medicationHarmony: number;
    regainResilience: number;
    careAccess: number;
  };

  warningFlags: WarningFlag[];
  medicationsAnalyzed: MedicationItem[];
  doctorDiscussionQuestions: string[];
  recommendedLabTests: string[];
}
