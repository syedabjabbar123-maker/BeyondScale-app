import { AssessmentInput, AssessmentResult, EOSSDetails, WarningFlag } from '../types/assessment';
import { COMMON_MEDICATIONS } from '../data/medications';

export function calculateAssessment(input: AssessmentInput): AssessmentResult {
  // Height & Weight normalization
  let heightInches = 0;
  if (input.useMetric) {
    heightInches = input.heightCm / 2.54;
  } else {
    heightInches = input.heightFt * 12 + input.heightIn;
  }
  if (heightInches <= 0) heightInches = 67; // default fallback 5'7"

  let weightLbs = input.useMetric ? input.weightKg * 2.20462 : input.weightLbs;
  if (weightLbs <= 0) weightLbs = 180;

  let waistInches = input.useMetric ? input.waistCm / 2.54 : input.waistIn;
  if (waistInches <= 0) waistInches = 36;

  let neckInches = input.useMetric ? input.neckCm / 2.54 : input.neckIn;

  // BMI calculation
  const bmi = Math.round(((weightLbs / (heightInches * heightInches)) * 703) * 10) / 10;
  
  let bmiCategory = 'Standard Weight';
  if (bmi < 18.5) bmiCategory = 'Underweight';
  else if (bmi < 25) bmiCategory = 'Normal Weight';
  else if (bmi < 30) bmiCategory = 'Overweight';
  else if (bmi < 35) bmiCategory = 'Class 1 Obesity';
  else if (bmi < 40) bmiCategory = 'Class 2 Obesity';
  else bmiCategory = 'Class 3 Obesity';

  // Waist to Height Ratio
  const waistToHeightRatio = Math.round((waistInches / heightInches) * 100) / 100;
  let wthrRisk = 'Low Risk';
  if (waistToHeightRatio >= 0.6) {
    wthrRisk = 'High Visceral Fat Risk';
  } else if (waistToHeightRatio >= 0.5) {
    wthrRisk = 'Increased Visceral Fat Risk';
  }

  // 1. STOP-BANG Sleep Apnea Screener Score
  let stopBang = 0;
  if (input.loudSnoring) stopBang += 1;
  if (input.daytimeFatigue || input.persistentExhaustion) stopBang += 1;
  if (input.gaspingWaking) stopBang += 1;
  if (input.highBloodPressure) stopBang += 1;
  if (bmi > 35) stopBang += 1;
  if (input.age > 50) stopBang += 1;
  if (neckInches > 0) {
    if (input.sex === 'male' && neckInches >= 17) stopBang += 1;
    if (input.sex === 'female' && neckInches >= 16) stopBang += 1;
  } else if (input.sex === 'male') {
    stopBang += 1;
  }
  if (input.sex === 'male') stopBang += 1;

  const sleepApneaRiskScore = Math.min(100, Math.round((stopBang / 8) * 100));
  let sleepApneaRiskLevel: 'Low' | 'Intermediate' | 'High' = 'Low';
  if (stopBang >= 5) sleepApneaRiskLevel = 'High';
  else if (stopBang >= 3) sleepApneaRiskLevel = 'Intermediate';

  // 2. Fatty Liver (MASLD) Suspicion Index
  let liverPoints = 0;
  if (input.ruqDiscomfort) liverPoints += 30;
  if (input.darkSkinPatches) liverPoints += 25;
  if (waistToHeightRatio >= 0.6) liverPoints += 20;
  if (input.familyFattyLiver) liverPoints += 15;
  if (input.highBloodPressure) liverPoints += 10;
  if (input.familyDiabetes) liverPoints += 10;
  if (bmi >= 30) liverPoints += 10;

  const fattyLiverRiskScore = Math.min(100, liverPoints);
  let fattyLiverRiskLevel: 'Low' | 'Moderate' | 'High' = 'Low';
  if (fattyLiverRiskScore >= 50) fattyLiverRiskLevel = 'High';
  else if (fattyLiverRiskScore >= 25) fattyLiverRiskLevel = 'Moderate';

  // 3. Muscle Loss (Sarcopenia) Risk Score
  let musclePoints = 0;
  if (input.rapidWeightLossWithoutResistance) musclePoints += 35;
  if (input.experiencedMuscleLoss) musclePoints += 30;
  if (input.dietCyclesCount >= 3) musclePoints += 15;
  if (input.age >= 50) musclePoints += 10;
  if (input.jointPainLimitation) musclePoints += 10;

  const muscleLossRiskScore = Math.min(100, musclePoints);
  let muscleLossRiskLevel: 'Low' | 'Moderate' | 'High' = 'Low';
  if (muscleLossRiskScore >= 50) muscleLossRiskLevel = 'High';
  else if (muscleLossRiskScore >= 25) muscleLossRiskLevel = 'Moderate';

  // 4. Set-Point Biology & Weight Regain Defense Score
  let regainPoints = 0;
  if (input.weightRegainCount >= 3) regainPoints += 35;
  else if (input.weightRegainCount >= 1) regainPoints += 20;

  if (input.extremeHungerAfterDiets) regainPoints += 25;
  if (input.dietCyclesCount >= 4) regainPoints += 20;
  if (input.familySevereObesity) regainPoints += 10;
  if (input.experiencedStigmaOrShame) regainPoints += 10;

  const setPointRegainScore = Math.min(100, regainPoints);
  let setPointRegainLevel: 'Low' | 'Moderate' | 'High (Biological Defense Active)' = 'Low';
  if (setPointRegainScore >= 55) setPointRegainLevel = 'High (Biological Defense Active)';
  else if (setPointRegainScore >= 30) setPointRegainLevel = 'Moderate';

  // 5. Medication Burden Analysis
  const analyzedMeds = COMMON_MEDICATIONS.filter(m => input.selectedMedicationIds.includes(m.id));
  const gainMedsCount = analyzedMeds.filter(m => m.weightEffect === 'weight-gain').length;
  const medicationBurdenScore = Math.min(100, gainMedsCount * 30);

  // 6. Care Access & Insurance Readiness Score
  let accessPoints = 0;
  if (input.hasPCP) accessPoints += 20;
  if (input.hasObesitySpecialist) accessPoints += 25;
  if (input.insuranceType === 'commercial' || input.insuranceType === 'medicare') accessPoints += 25;
  if (!input.hadPriorAuthDenial) accessPoints += 15;
  if (input.monthlyOutofPocketBudget !== '<$50') accessPoints += 15;

  const insuranceReadinessScore = Math.min(100, accessPoints);

  // Determine Edmonton Obesity Staging System (EOSS) Stage
  let eossStage: 0 | 1 | 2 | 3 | 4 = 0;

  const hasModerateComorbidity = input.highBloodPressure || input.ruqDiscomfort || sleepApneaRiskLevel === 'Intermediate' || fattyLiverRiskLevel === 'Moderate' || input.jointPainLimitation;
  const hasSevereComorbidity = sleepApneaRiskLevel === 'High' || fattyLiverRiskLevel === 'High' || (input.jointPainLimitation && input.highBloodPressure && input.gaspingWaking);

  if (hasSevereComorbidity) {
    eossStage = 3;
  } else if (hasModerateComorbidity) {
    eossStage = 2;
  } else if (input.loudSnoring || input.daytimeFatigue || input.stressLevel >= 7 || input.darkSkinPatches) {
    eossStage = 1;
  } else {
    eossStage = 0;
  }

  const eossDetailsMap: Record<number, EOSSDetails> = {
    0: {
      stage: 0,
      title: 'EOSS Stage 0: No Apparent Risk Factors or Comorbidities',
      description: 'No current physical, metabolic, or psychological symptoms related to obesity. Metabolic profiles, liver enzymes, and airway function are optimal.',
      metabolicRisk: 'None',
      physicalRisk: 'None',
      mentalRisk: 'None',
      actionRecommendation: 'Focus on primary health preservation, physical strength, and intuitive balanced nutrition. BMI alone should not trigger aggressive caloric restrictions.'
    },
    1: {
      stage: 1,
      title: 'EOSS Stage 1: Subclinical Risk Factors / Mild Symptoms',
      description: 'Presence of subclinical risk factors such as mild daytime fatigue, slight joint stiffness, or early metabolic stress markers. Airway and liver require proactive monitoring.',
      metabolicRisk: 'Mild',
      physicalRisk: 'Mild',
      mentalRisk: 'Mild',
      actionRecommendation: 'Initiate lifestyle optimization focused on sleep hygiene, resistance training for muscle preservation, and preventive blood work (ALT/AST, HbA1c).'
    },
    2: {
      stage: 2,
      title: 'EOSS Stage 2: Established Chronic Disease & Physical Impact',
      description: 'Presence of established obesity-related chronic conditions (e.g., elevated blood pressure, moderate sleep apnea symptoms, fatty liver suspicion, or joint limitations).',
      metabolicRisk: 'Moderate',
      physicalRisk: 'Moderate',
      mentalRisk: 'Moderate',
      actionRecommendation: 'Medical therapy recommended. Screen formally for obstructive sleep apnea (overnight sleep study) and MASLD liver fibrosis. Consider evidence-based medical treatments.'
    },
    3: {
      stage: 3,
      title: 'EOSS Stage 3: Significant End-Organ Damage or Severe Symptoms',
      description: 'Significant physical limitations, severe sleep disturbances, elevated metabolic risk, or significant emotional burden related to weight management.',
      metabolicRisk: 'Severe',
      physicalRisk: 'Severe',
      mentalRisk: 'Severe',
      actionRecommendation: 'Comprehensive multidisciplinary clinical management indicated (Obesity Medicine physician, sleep specialist, gastroenterologist/hepatologist, and dietitian).'
    },
    4: {
      stage: 4,
      title: 'EOSS Stage 4: Severe Disability & Advanced Complications',
      description: 'Severe, disabling chronic health complications resulting from long-standing obesity and metabolic stress.',
      metabolicRisk: 'End-Stage',
      physicalRisk: 'End-Stage',
      mentalRisk: 'End-Stage',
      actionRecommendation: 'Intensive medical, surgical, and restorative support required with specialized care teams.'
    }
  };

  const eoss = eossDetailsMap[eossStage];

  // Warning Flags logic
  const warningFlags: WarningFlag[] = [];

  if (sleepApneaRiskLevel === 'High' || sleepApneaRiskLevel === 'Intermediate') {
    warningFlags.push({
      id: 'flag-sleep-apnea',
      title: 'High / Intermediate Sleep Apnea Risk (STOP-BANG Alert)',
      category: 'sleep',
      severity: sleepApneaRiskLevel === 'High' ? 'high' : 'moderate',
      summary: 'Symptoms such as loud snoring, daytime fatigue, or gasping indicate potential nocturnal airway collapse.',
      detailedReason: 'Sleep apnea causes nocturnal oxygen dips, spiking cortisol and adrenaline. This worsens insulin resistance, makes weight loss harder, and increases cardiovascular strain.',
      recommendedAction: 'Ask your primary doctor for a Referral for an Home Sleep Apnea Test (HSAT) or overnight polysomnography.'
    });
  }

  if (fattyLiverRiskLevel === 'High' || fattyLiverRiskLevel === 'Moderate') {
    warningFlags.push({
      id: 'flag-fatty-liver',
      title: 'Fatty Liver (MASLD) Screening Recommended',
      category: 'liver',
      severity: fattyLiverRiskLevel === 'High' ? 'high' : 'moderate',
      summary: 'Visceral fat indicators, abdominal discomfort, or skin changes suggest excess liver fat accumulation.',
      detailedReason: 'Fatty liver is a silent condition affecting up to 70% of people with obesity. Standard body weight scales cannot detect liver inflammation.',
      recommendedAction: 'Request a liver panel (ALT/AST), fasting lipids, and a FIB-4 Fibrosis Score calculation at your next doctor visit.'
    });
  }

  if (gainMedsCount > 0) {
    warningFlags.push({
      id: 'flag-medications',
      title: `${gainMedsCount} Prescription Medication(s) May Promote Weight Gain`,
      category: 'medication',
      severity: gainMedsCount >= 2 ? 'high' : 'moderate',
      summary: `You are currently taking medication(s) (${analyzedMeds.filter(m => m.weightEffect === 'weight-gain').map(m => m.name.split(' ')[0]).join(', ')}) known to lower metabolic rate or increase appetite.`,
      detailedReason: 'Many essential medications for blood pressure, depression, diabetes, or inflammation can suppress metabolism by 4-9% or increase insulin secretion.',
      recommendedAction: 'Do NOT stop taking prescribed medications. Share our Medication Summary with your prescribing physician to evaluate weight-neutral alternatives.'
    });
  }

  if (setPointRegainLevel.startsWith('High')) {
    warningFlags.push({
      id: 'flag-regain-biology',
      title: 'Biological Regain Set-Point Active (Not Willpower Failure)',
      category: 'biology',
      severity: 'high',
      summary: 'Your history of weight regain and post-diet hunger reflects an active hypothalamic starvation response.',
      detailedReason: 'Repeated diet attempts trigger a biological counter-attack: ghrelin surges, leptin drops, and metabolic rate slows. This is evolutionary biology, not character failure.',
      recommendedAction: 'Focus on metabolic stability and evidence-based therapies (e.g. GLP-1/GIP medications or medical nutrition) that target central nervous system hunger pathways.'
    });
  }

  if (muscleLossRiskLevel === 'High' || muscleLossRiskLevel === 'Moderate') {
    warningFlags.push({
      id: 'flag-muscle-sarcopenia',
      title: 'Sarcopenia & Muscle Preservation Warning',
      category: 'muscle',
      severity: muscleLossRiskLevel === 'High' ? 'high' : 'moderate',
      summary: 'Rapid weight loss cycles without progressive resistance exercise put your skeletal muscle mass at risk.',
      detailedReason: 'Skeletal muscle is your main metabolic engine for burning glucose. Losing muscle lowers resting metabolic rate, predisposing you to weight regain.',
      recommendedAction: 'Prioritize resistance/strength training 2-3x weekly and target 1.2-1.6g of high-quality protein per kg of estimated ideal body weight.'
    });
  }

  if (insuranceReadinessScore < 50) {
    warningFlags.push({
      id: 'flag-access-barriers',
      title: 'Care Access & Coverage Navigation Needed',
      category: 'access',
      severity: 'moderate',
      summary: 'Potential gaps in prior authorization readiness or dedicated obesity medicine specialty support.',
      detailedReason: 'Obesity is a chronic relapsing disease requiring continuous care. Insurance companies frequently require multi-step documentation for coverage.',
      recommendedAction: 'Use our Insurance Navigation Playbook to gather 6-month weight history, comorbidity records, and prior authorization templates.'
    });
  }

  // Doctor discussion questions generator
  const doctorDiscussionQuestions: string[] = [
    'How does my Edmonton Obesity Staging System (EOSS) stage reflect my overall health beyond my BMI?',
    'Could any of my current prescription medications be contributing to weight gain or metabolic slowdown?',
    'Can we order a routine liver function test (ALT/AST) and calculate my FIB-4 score to screen for fatty liver (MASLD)?'
  ];

  if (sleepApneaRiskLevel !== 'Low') {
    doctorDiscussionQuestions.push('Based on my snoring and fatigue scores, can we order a Home Sleep Apnea Test (HSAT) to evaluate for obstructive sleep apnea?');
  }

  if (muscleLossRiskLevel !== 'Low') {
    doctorDiscussionQuestions.push('What strategies or dietary protein targets do you recommend to preserve skeletal muscle mass while improving body composition?');
  }

  if (input.interestedInGLP1 || input.interestedInBariatric) {
    doctorDiscussionQuestions.push('Am I a candidate for evidence-based medical obesity therapies (such as GLP-1/GIP receptor agonists) or specialized bariatric care?');
  }

  // Recommended lab tests
  const recommendedLabTests: string[] = [
    'Comprehensive Metabolic Panel (CMP) - including ALT, AST liver enzymes',
    'FIB-4 Index Score calculation for non-alcoholic fatty liver fibrosis risk',
    'Hemoglobin A1c (HbA1c) & Fasting Plasma Glucose',
    'Fasting Lipid Profile (Triglycerides, HDL, LDL, Non-HDL)',
    'High-Sensitivity C-Reactive Protein (hs-CRP) for systemic inflammation',
    'Thyroid Stimulating Hormone (TSH) & Free T4'
  ];

  if (sleepApneaRiskLevel !== 'Low') {
    recommendedLabTests.push('Overnight Home Sleep Apnea Test (HSAT) / Diagnostic Polysomnography');
  }

  // Multi-dimensional Radar Scores (0-100 where 100 is healthiest state)
  const radarScores = {
    metabolicAirway: Math.max(10, 100 - sleepApneaRiskScore),
    bodyComposition: Math.max(10, 100 - muscleLossRiskScore),
    hormonesSleep: Math.max(10, Math.round((input.sleepHours / 8) * 40 + (10 - input.stressLevel) * 6)),
    medicationHarmony: Math.max(10, 100 - medicationBurdenScore),
    regainResilience: Math.max(10, 100 - setPointRegainScore),
    careAccess: Math.max(10, insuranceReadinessScore)
  };

  return {
    bmi,
    bmiCategory,
    waistToHeightRatio,
    wthrRisk,
    eoss,
    sleepApneaRiskScore,
    sleepApneaRiskLevel,
    fattyLiverRiskScore,
    fattyLiverRiskLevel,
    muscleLossRiskScore,
    muscleLossRiskLevel,
    setPointRegainScore,
    setPointRegainLevel,
    medicationBurdenScore,
    insuranceReadinessScore,
    radarScores,
    warningFlags,
    medicationsAnalyzed: analyzedMeds,
    doctorDiscussionQuestions,
    recommendedLabTests
  };
}

// Preset profiles for quick testing/demoing
export const DEMO_PRESETS = [
  {
    id: 'preset-sleep-liver',
    name: 'Profile A: High Sleep Apnea & Fatty Liver Warning Signs',
    subtitle: 'Demonstrates unscreened warning signs missed by weight alone',
    input: {
      age: 48,
      sex: 'male' as const,
      heightFt: 5,
      heightIn: 10,
      heightCm: 178,
      useMetric: false,
      weightLbs: 235,
      weightKg: 106.6,
      waistIn: 42,
      waistCm: 106,
      neckIn: 17.5,
      neckCm: 44.5,
      loudSnoring: true,
      daytimeFatigue: true,
      gaspingWaking: true,
      morningHeadaches: true,
      highBloodPressure: true,
      ruqDiscomfort: true,
      darkSkinPatches: false,
      persistentExhaustion: true,
      jointPainLimitation: true,
      sleepHours: 5.5,
      sleepQuality: 'poor' as const,
      shiftWork: false,
      stressLevel: 8,
      emotionalEatingFreq: 'frequent' as const,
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
      insuranceType: 'commercial' as const,
      interestedInGLP1: true,
      interestedInBariatric: false,
      interestedInDietitian: true,
      hadPriorAuthDenial: true,
      monthlyOutofPocketBudget: '$50-$150' as const
    }
  },
  {
    id: 'preset-regain-meds',
    name: 'Profile B: Chronic Weight Regain & Medication Burden',
    subtitle: 'Demonstrates set-point biology & prescription weight contributors',
    input: {
      age: 42,
      sex: 'female' as const,
      heightFt: 5,
      heightIn: 4,
      heightCm: 162,
      useMetric: false,
      weightLbs: 210,
      weightKg: 95,
      waistIn: 38,
      waistCm: 96,
      neckIn: 15,
      neckCm: 38,
      loudSnoring: false,
      daytimeFatigue: true,
      gaspingWaking: false,
      morningHeadaches: false,
      highBloodPressure: false,
      ruqDiscomfort: false,
      darkSkinPatches: true,
      persistentExhaustion: true,
      jointPainLimitation: false,
      sleepHours: 6,
      sleepQuality: 'fair' as const,
      shiftWork: true,
      stressLevel: 9,
      emotionalEatingFreq: 'frequent' as const,
      selectedMedicationIds: ['ssri_paroxetine', 'corticosteroids', 'antihistamines_h1'],
      familyDiabetes: true,
      familyHeartDisease: false,
      familyFattyLiver: false,
      familySevereObesity: true,
      familyPCOSOrThyroid: true,
      dietCyclesCount: 8,
      weightRegainCount: 6,
      rapidWeightLossWithoutResistance: true,
      experiencedMuscleLoss: true,
      extremeHungerAfterDiets: true,
      experiencedStigmaOrShame: true,
      hasPCP: true,
      hasObesitySpecialist: false,
      insuranceType: 'commercial' as const,
      interestedInGLP1: true,
      interestedInBariatric: false,
      interestedInDietitian: true,
      hadPriorAuthDenial: false,
      monthlyOutofPocketBudget: '$150-$300' as const
    }
  }
];
