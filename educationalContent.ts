export interface EducationalTopic {
  id: string;
  title: string;
  subtitle: string;
  category: 'biology' | 'warning-signs' | 'metrics' | 'access' | 'myths';
  readTime: string;
  iconName: string;
  summary: string;
  keyPoints: string[];
  contentSections: {
    heading: string;
    body: string;
    highlightBox?: string;
  }[];
}

export const EDUCATIONAL_TOPICS: EducationalTopic[] = [
  {
    id: 'biology-of-regain',
    title: 'Why Weight Regain Is Biology, Not Character Failure',
    subtitle: 'Understanding the Hypothalamic Defense Mechanism & Hormonal Adaptations',
    category: 'biology',
    readTime: '4 min read',
    iconName: 'Dna',
    summary: 'When you lose weight through caloric restriction, your brain perceives starvation. It actively counter-attacks by altering appetite hormones and slowing metabolism.',
    keyPoints: [
      'Ghrelin (the hunger hormone) surges by up to 24% and stays elevated for over a year after weight loss.',
      'Leptin (the fullness hormone) plummets, leaving brain hunger centers continuously signaled.',
      'Resting Metabolic Rate (RMR) drops beyond what is expected from mass reduction alone (Adaptive Thermogenesis).',
      'Evolution designed your body to defend against famine, making regain a natural biological defense, not a lack of willpower.'
    ],
    contentSections: [
      {
        heading: 'The Evolutionary Thermostat (Set-Point Theory)',
        body: 'For hundreds of thousands of years, human survival depended on conserving body fat during famines. When you reduce energy intake, your hypothalamus triggers an ancient defense system. It treats weight loss as a life-threatening emergency, adjusting hormonal signals to compel eating and conserve energy.',
        highlightBox: 'Clinical Insight: In landmark clinical trials, individuals who lost weight had persistent hormonal alterations signaling starvation 62 weeks after initial weight loss, confirming that hunger isn\'t in your head—it\'s in your endocrinology.'
      },
      {
        heading: 'The Triple Hormonal Counter-Attack',
        body: '1. Ghrelin Surge: Secreted by the stomach, ghrelin drives intense food cravings and food-seeking behavior.\n2. Leptin Depletion: Secreted by adipose tissue, leptin drops dramatically, signaling the brain that energy stores are critically low.\n3. Adaptive Thermogenesis: Muscles become up to 20% more energy-efficient, burning far fewer calories for the exact same movements.'
      },
      {
        heading: 'Shifting from Blame to Biological Care',
        body: 'Recognizing obesity as a complex, biological, chronic disease shifts the clinical focus from personal fault to medical care. Evidence-based therapies (GLP-1/GIP receptor agonists, bariatric procedures, structured medical nutrition) work by addressing these hormonal signals at the brain level.'
      }
    ]
  },
  {
    id: 'unscreened-sleep-apnea',
    title: 'The Silent Airway: Sleep Apnea & Chronic Fatigue',
    subtitle: 'Why Snoring and Morning Headaches Are Critical Obesity Red Flags',
    category: 'warning-signs',
    readTime: '3 min read',
    iconName: 'Moon',
    summary: 'Obstructive Sleep Apnea (OSA) affects up to 70% of individuals with severe obesity, yet over 80% remain undiagnosed, driving nighttime oxygen dips and daytime exhaustion.',
    keyPoints: [
      'Upper airway collapsibility increases with soft tissue deposition around the neck and pharynx.',
      'Nighttime hypoxia triggers nocturnal adrenaline surges, raising morning blood pressure.',
      'Fragmented sleep disrupts ghrelin and leptin balance, worsening carbohydrate cravings during the day.',
      'Daytime fatigue is frequently misdiagnosed as "laziness" when it is actually severe sleep fragmentation.'
    ],
    contentSections: [
      {
        heading: 'The Sleep-Metabolism Vicious Cycle',
        body: 'When airway passages narrow during sleep, breathing stops repeatedly for 10 to 60 seconds. Each pause forces the brain to wake up briefly to gasp for air. This prevents deep REM and slow-wave restorative sleep.',
        highlightBox: 'Screening Tip: The STOP-BANG questionnaire evaluates Snoring, Tiredness, Observed apnea, High Blood Pressure, BMI > 35, Age > 50, Neck circumference > 16 inches, and Male gender.'
      },
      {
        heading: 'Hormonal Impact of Poor Sleep',
        body: 'Sleep deprivation increases evening cortisol levels and reduces insulin sensitivity by up to 30%. Treating OSA with Continuous Positive Airway Pressure (CPAP) or weight-focused interventions dramatically improves daytime vitality and metabolic markers.'
      }
    ]
  },
  {
    id: 'fatty-liver-masld',
    title: 'MASLD: The Silent Liver Epidemic in Obesity',
    subtitle: 'Metabolic Dysfunction-Associated Steatotic Liver Disease Explained',
    category: 'warning-signs',
    readTime: '4 min read',
    iconName: 'Activity',
    summary: 'Fatty liver disease often has zero outward symptoms until advanced stages. Screening liver enzymes (ALT/AST) and non-invasive fibrosis scores (FIB-4) is essential.',
    keyPoints: [
      'Over 70% of adults with obesity have excess triglyceride accumulation in liver tissue.',
      'Fatty liver can progress from simple steatosis to steatohepatitis (MASH), fibrosis, and liver cirrhosis.',
      'Standard scale weight provides ZERO indication of whether fat is stored safely in subcutaneous tissue or dangerously inside the liver.',
      'Modest weight reductions of 5-10% can reverse liver fat and reduce hepatic inflammation.'
    ],
    contentSections: [
      {
        heading: 'Why the Liver Accumulates Fat',
        body: 'When subcutaneous fat stores overflow or become insulin resistant, free fatty acids spill directly into the portal circulation. The liver captures these lipids, storing them as intrahepatic triglycerides.',
        highlightBox: 'Diagnostic Brief: Ask your doctor for routine blood tests including ALT, AST, platelet count, and a FIB-4 index score calculation, or an ultrasound/FibroScan.'
      },
      {
        heading: 'Unscreened Symptoms to Watch For',
        body: 'While often asymptomatic, early signs can include vague fullness or ache in the right upper abdomen (under the ribs), persistent unexplained malaise, and insulin resistance signs like dark skin velvety patches (acanthosis nigricans).'
      }
    ]
  },
  {
    id: 'eoss-beyond-bmi',
    title: 'Edmonton Obesity Staging System (EOSS)',
    subtitle: 'Why Health Status Matters Far More Than BMI Numbers',
    category: 'metrics',
    readTime: '3 min read',
    iconName: 'ShieldCheck',
    summary: 'BMI only measures height vs weight. EOSS evaluates your actual physical symptoms, mental health, and metabolic diseases to guide medical priority.',
    keyPoints: [
      'Stage 0: No apparent risk factors, physical or mental limitations.',
      'Stage 1: Mild subclinical markers (borderline glucose, mild fatigue, slight joint ache).',
      'Stage 2: Established chronic disease (T2D, hypertension, sleep apnea, moderate osteoarthritis).',
      'Stage 3: Severe organ damage or mobility impairment (heart failure, severe depression, organ failure).',
      'Stage 4: End-stage severe disability from obesity-related chronic complications.'
    ],
    contentSections: [
      {
        heading: 'The Flaw of Relying Solely on BMI',
        body: 'BMI treats a muscular athlete, a person with high visceral fat, and a person with metabolic wellness identically. Two individuals with a BMI of 34 may have vastly different medical needs: one with zero metabolic disease (EOSS Stage 0) and another with severe sleep apnea and liver disease (EOSS Stage 2 or 3).'
      }
    ]
  },
  {
    id: 'sarcopenia-muscle-preservation',
    title: 'Sarcopenic Obesity & Muscle Loss Warning',
    subtitle: 'Why Losing Muscle Harms Your Metabolic Rate',
    category: 'metrics',
    readTime: '3 min read',
    iconName: 'Zap',
    summary: 'Rapid caloric restriction without adequate dietary protein or resistance exercise can cause up to 40% of weight lost to come from lean skeletal muscle.',
    keyPoints: [
      'Skeletal muscle is your primary organ for glucose disposal and basal metabolic rate.',
      'Losing muscle lowers your daily calorie expenditure permanent baseline.',
      'Sarcopenic obesity combines high fat mass with low muscle strength, doubling disability risk.',
      'Preserving muscle requires 1.2–1.6g protein per kg ideal body mass and progressive resistance training.'
    ],
    contentSections: [
      {
        heading: 'The Hidden Danger of "Fast" Weight Loss',
        body: 'When the scale drops rapidly on crash diets, a significant portion of the loss is functional muscle tissue and hydration. When weight regain occurs (which happens biologically), it is almost entirely fat mass. Over multiple cycles, body fat percentage increases while muscle mass declines—a phenomenon known as weight cycling or sarcopenic progression.'
      }
    ]
  },
  {
    id: 'navigating-insurance-access',
    title: 'Chronic Care & Navigating Insurance Coverage',
    subtitle: 'Overcoming Cost & Coverage Barriers for Anti-Obesity Treatments',
    category: 'access',
    readTime: '5 min read',
    iconName: 'DollarSign',
    summary: 'Obesity requires continuous, long-term medical management. Understanding insurance prior authorizations, medical necessity letters, and manufacturer assistance programs is vital.',
    keyPoints: [
      'Anti-obesity medications (GLP-1s) are often classified under optional exclusion lists by insurance plans.',
      'A successful Prior Authorization (PA) requires documented history of lifestyle attempts, EOSS staging, and metabolic comorbidities.',
      'Manufacturer savings cards (e.g., Zepbound, Wegovy savings cards) can lower copays significantly for covered commercial insurance.',
      'Advocacy for obesity care access is expanding through legislative policies like the Treat and Reduce Obesity Act (TROA).'
    ],
    contentSections: [
      {
        heading: 'Building Your Prior Authorization Portfolio',
        body: 'To maximize insurance approval:\n1. Ensure your provider documents specific comorbidities (e.g., hypertension, dyslipidemia, sleep apnea, prediabetes).\n2. Document at least 6 months of supervised lifestyle modification.\n3. Request a formal appeal if initial PA is denied, including peer-reviewed clinical data.'
      }
    ]
  }
];

export const MYTH_FACTS = [
  {
    myth: 'Weight regain is caused by lack of willpower and self-discipline.',
    fact: 'Weight regain is driven by evolutionary biological responses: ghrelin rises, leptin drops, and resting metabolic rate slows down dramatically to defend body mass.',
    explanation: 'Clinical studies show metabolic adaptation persists for years after weight loss, making medical and biological support essential.'
  },
  {
    myth: 'BMI is the single best tool to determine a person\'s health status.',
    fact: 'BMI measures only total mass over height. It fails to distinguish visceral fat from subcutaneous fat, muscle mass, liver health, or airway stability.',
    explanation: 'The Edmonton Obesity Staging System (EOSS) and Waist-to-Height ratio provide far more accurate clinical risk assessments.'
  },
  {
    myth: 'Fatty liver disease only affects people who consume excess alcohol.',
    fact: 'Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD) affects up to 70% of individuals with obesity without significant alcohol intake.',
    explanation: 'MASLD is caused by hepatic fat accumulation driven by insulin resistance and metabolic dysfunction.'
  },
  {
    myth: 'If you are losing weight, any weight loss is healthy weight loss.',
    fact: 'Rapid weight loss without adequate protein and resistance exercise can lead to severe muscle loss (sarcopenia), lowering metabolic rate.',
    explanation: 'Preserving lean muscle is vital for metabolic health, insulin sensitivity, and long-term functional mobility.'
  }
];
