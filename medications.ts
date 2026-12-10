import { MedicationItem } from '../types/assessment';

export const COMMON_MEDICATIONS: MedicationItem[] = [
  // Antihypertensives & Cardiovascular
  {
    id: 'beta_blockers',
    name: 'Beta-Blockers (e.g. Atenolol, Metoprolol, Propranolol)',
    brandNames: ['Tenormin', 'Lopressor', 'Toprol-XL', 'Inderal'],
    category: 'Cardiovascular / Blood Pressure',
    weightEffect: 'weight-gain',
    mechanism: 'Can lower resting metabolic rate by 4-9%, reduce energy expenditure during exercise, and promote fatigue.',
    alternativeNotes: 'Discuss alternatives like ACE inhibitors (e.g., Lisinopril), ARBs (e.g., Losartan), or Carvedilol/Nebivolol which have less metabolic suppression.'
  },
  {
    id: 'alpha_blockers',
    name: 'Older Antihypertensives (e.g., Clonidine)',
    brandNames: ['Catapres'],
    category: 'Cardiovascular / Blood Pressure',
    weightEffect: 'weight-gain',
    mechanism: 'Causes fluid retention, sedation, and decreased physical activity.',
    alternativeNotes: 'Calcium channel blockers (Amlodipine) or ARBs are often weight-neutral alternatives.'
  },

  // Diabetes Medications
  {
    id: 'insulin',
    name: 'Exogenous Insulin (e.g., Glargine, Novolog, Humalog)',
    brandNames: ['Lantus', 'Basaglar', 'Humalog', 'Novolog'],
    category: 'Diabetes',
    weightEffect: 'weight-gain',
    mechanism: 'Promotes fat storage (lipogenesis) and reduces urinary glucose excretion as blood sugar normalizes.',
    alternativeNotes: 'Co-prescribing GLP-1/GIP receptor agonists or SGLT2 inhibitors can counteract insulin-associated weight gain and often decrease insulin requirements.'
  },
  {
    id: 'sulfonylureas',
    name: 'Sulfonylureas (e.g., Glipizide, Glyburide, Glimepiride)',
    brandNames: ['Glucotrol', 'Micronase', 'Amaryl'],
    category: 'Diabetes',
    weightEffect: 'weight-gain',
    mechanism: 'Stimulates pancreatic insulin secretion independent of meal intake, increasing hypoglycemia risk and hunger.',
    alternativeNotes: 'Metformin, SGLT2 inhibitors (Farxiga, Jardiance), or GLP-1s are weight-neutral or weight-reducing alternatives.'
  },
  {
    id: 'tzds',
    name: 'Thiazolidinediones (e.g., Pioglitazone, Rosiglitazone)',
    brandNames: ['Actos', 'Avandia'],
    category: 'Diabetes',
    weightEffect: 'weight-gain',
    mechanism: 'Induces adipocyte differentiation and subcutaneous fat accumulation, along with fluid retention.',
    alternativeNotes: 'SGLT2 inhibitors or GLP-1 RAs provide glycemic control with weight reduction benefits.'
  },

  // Antidepressants & Psychiatric
  {
    id: 'ssri_paroxetine',
    name: 'Paroxetine / Sertraline (SSRIs)',
    brandNames: ['Paxil', 'Zoloft'],
    category: 'Antidepressants / Mental Health',
    weightEffect: 'weight-gain',
    mechanism: 'Long-term SSRI use can alter 5-HT2C serotonin receptors, increasing carbohydrate cravings and appetite.',
    alternativeNotes: 'Bupropion (Wellbutrin) is weight-loss favorable; SNRI options (Duloxetine, Venlafaxine) are generally weight-neutral.'
  },
  {
    id: 'tca_amitriptyline',
    name: 'Tricyclic Antidepressants (e.g., Amitriptyline, Nortriptyline)',
    brandNames: ['Elavil', 'Pamelor'],
    category: 'Antidepressants / Pain',
    weightEffect: 'weight-gain',
    mechanism: 'Strong H1-histamine and 5-HT2C antagonist action driving appetite, sedation, and dry mouth leading to sugary drink intake.',
    alternativeNotes: 'Discuss SNRIs or Bupropion with your physician depending on the indication (neuropathy, depression, sleep).'
  },
  {
    id: 'atypical_antipsychotics',
    name: 'Second-Gen Antipsychotics (e.g., Olanzapine, Quetiapine, Risperidone)',
    brandNames: ['Zyprexa', 'Seroquel', 'Risperdal'],
    category: 'Psychiatric / Sleep / Mood',
    weightEffect: 'weight-gain',
    mechanism: 'Significant metabolic perturbation, hypothalamic leptin resistance, severe appetite increase, and insulin resistance.',
    alternativeNotes: 'Aripiprazole (Abilify), Ziprasidone (Geodon), or Lurasidone (Latuda) have lower metabolic disruption profiles.'
  },

  // Anti-Epileptics & Mood Stabilizers
  {
    id: 'valproic_acid',
    name: 'Valproate / Valproic Acid / Carbamazepine',
    brandNames: ['Depakote', 'Tegretol'],
    category: 'Mood / Seizure',
    weightEffect: 'weight-gain',
    mechanism: 'Increases hyperinsulinemia and impairs fatty acid oxidation in mitochondria.',
    alternativeNotes: 'Topiramate (Topamax) or Lamotrigine (Lamictal) are mood/seizure options associated with weight stability or loss.'
  },
  {
    id: 'gabapentin_pregabalin',
    name: 'Gabapentin / Pregabalin',
    brandNames: ['Neurontin', 'Lyrica'],
    category: 'Neuropathy / Pain / Anxiety',
    weightEffect: 'weight-gain',
    mechanism: 'Promotes peripheral edema, fluid retention, and increased appetite.',
    alternativeNotes: 'Duloxetine (Cymbalta) or SNRI agents may manage nerve pain without fluid retention.'
  },

  // Corticosteroids
  {
    id: 'corticosteroids',
    name: 'Systemic Corticosteroids (e.g., Prednisone, Dexamethasone)',
    brandNames: ['Deltasone', 'Decadron', 'Medrol'],
    category: 'Anti-Inflammatory / Steroids',
    weightEffect: 'weight-gain',
    mechanism: 'Promotes gluconeogenesis, severe visceral adiposity deposition, muscle wasting (catabolism), and intense appetite.',
    alternativeNotes: 'Steroid-sparing immunosuppressants or targeted biologics can reduce chronic steroid dependency when applicable.'
  },

  // Antihistamines
  {
    id: 'antihistamines_h1',
    name: 'Sedating H1 Antihistamines (e.g., Cetirizine, Diphenhydramine)',
    brandNames: ['Zyrtec', 'Benadryl'],
    category: 'Allergies / Sleep Aid',
    weightEffect: 'weight-gain',
    mechanism: 'Central H1 receptor block reduces leptin signaling, promoting daytime drowsiness and carbohydrate cravings.',
    alternativeNotes: 'Second/third-generation non-sedating antihistamines (Fexofenadine/Allegra, Desloratadine) or nasal steroid sprays.'
  },

  // Weight Neutral or Weight Loss Favorable
  {
    id: 'metformin',
    name: 'Metformin',
    brandNames: ['Glucophage'],
    category: 'Diabetes / Metabolic',
    weightEffect: 'weight-loss',
    mechanism: 'Improves hepatic insulin sensitivity, increases GDF15 hormone, mildly suppresses appetite.',
    alternativeNotes: 'First-line foundational agent for type 2 diabetes and metabolic insulin resistance.'
  },
  {
    id: 'glp1_gip',
    name: 'GLP-1 / GIP Receptor Agonists (e.g., Tirzepatide, Semaglutide)',
    brandNames: ['Zepbound', 'Wegovy', 'Mounjaro', 'Ozempic'],
    category: 'Obesity / Diabetes',
    weightEffect: 'weight-loss',
    mechanism: 'Enhances satiety in brain centers, slows gastric emptying, improves insulin secretion, reduces visceral fat.',
    alternativeNotes: 'FDA-approved anti-obesity medications requiring medical supervision and ongoing lifestyle alignment.'
  },
  {
    id: 'bupropion',
    name: 'Bupropion',
    brandNames: ['Wellbutrin', 'Zyban'],
    category: 'Antidepressants / Smoking Cessation',
    weightEffect: 'weight-loss',
    mechanism: 'Dopamine and norepinephrine reuptake inhibition enhances energy expenditure and satiety.',
    alternativeNotes: 'Often combined with naltrexone for anti-obesity therapy (Contrave).'
  },
  {
    id: 'topiramate',
    name: 'Topiramate',
    brandNames: ['Topamax'],
    category: 'Migraine / Mood / Seizure',
    weightEffect: 'weight-loss',
    mechanism: 'GABA modulation and carbonic anhydrase inhibition reduce appetite and altered taste sensitivity.',
    alternativeNotes: 'Used off-label or in combination with phentermine (Qsymia) for weight management.'
  }
];
