export interface TitrationExperiment {
  id: string;
  name: string;
  class: '11' | '12';
  type: 'acid-base' | 'redox';
  titrant: string; // Substance in Burette
  analyte: string; // Substance in Flask
  indicator: string;
  initialColor: string;
  endPointColor: string;
  equivalencePoint: number; // ml of titrant needed
  description: string;
  equation: string;
}

export const TITRATION_EXPERIMENTS: TitrationExperiment[] = [
  {
    id: 'hcl-naoh',
    name: 'Strong Acid vs Strong Base',
    class: '11',
    type: 'acid-base',
    titrant: 'NaOH (0.1M)',
    analyte: 'HCl (0.1M)',
    indicator: 'Phenolphthalein',
    initialColor: 'bg-transparent',
    endPointColor: 'bg-pink-500/60',
    equivalencePoint: 20.0,
    description: 'Standardization of HCl using NaOH solution.',
    equation: 'HCl + NaOH → NaCl + H2O'
  },
  {
    id: 'oxalic-naoh',
    name: 'Weak Acid vs Strong Base',
    class: '11',
    type: 'acid-base',
    titrant: 'NaOH (0.1M)',
    analyte: 'Oxalic Acid (0.1M)',
    indicator: 'Phenolphthalein',
    initialColor: 'bg-transparent',
    endPointColor: 'bg-pink-400/50',
    equivalencePoint: 20.0,
    description: 'Determination of strength of NaOH using standard Oxalic Acid.',
    equation: '(COOH)2 + 2NaOH → (COONa)2 + 2H2O'
  },
  {
    id: 'kmno4-mohr',
    name: 'KMnO4 vs Mohr\'s Salt',
    class: '12',
    type: 'redox',
    titrant: 'KMnO4 (0.02M)',
    analyte: 'Mohr\'s Salt (0.1M)',
    indicator: 'Self (KMnO4)',
    initialColor: 'bg-green-100/20',
    endPointColor: 'bg-purple-300/40',
    equivalencePoint: 20.0,
    description: 'Redox titration to determine the strength of KMnO4.',
    equation: '2KMnO4 + 10FeSO4(NH4)2SO4.6H2O + 8H2SO4 → K2SO4 + 2MnSO4 + 5Fe2(SO4)3 + 10(NH4)2SO4 + 68H2O'
  },
  {
    id: 'kmno4-oxalic',
    name: 'KMnO4 vs Oxalic Acid',
    class: '12',
    type: 'redox',
    titrant: 'KMnO4 (0.02M)',
    analyte: 'Oxalic Acid (0.1M)',
    indicator: 'Self (KMnO4)',
    initialColor: 'bg-transparent',
    endPointColor: 'bg-purple-200/30',
    equivalencePoint: 20.0,
    description: 'Redox titration requiring heating (60-70°C).',
    equation: '2KMnO4 + 5(COOH)2 + 3H2SO4 → K2SO4 + 2MnSO4 + 10CO2 + 8H2O'
  },
  {
    id: 'hcl-na2co3',
    name: 'Strong Acid vs Weak Base',
    class: '11',
    type: 'acid-base',
    titrant: 'HCl (0.1M)',
    analyte: 'Na2CO3 (0.1M)',
    indicator: 'Methyl Orange',
    initialColor: 'bg-yellow-300/40',
    endPointColor: 'bg-red-400/50',
    equivalencePoint: 20.0,
    description: 'Determination of strength of HCl using Sodium Carbonate.',
    equation: 'Na2CO3 + 2HCl → 2NaCl + H2O + CO2'
  },
  {
    id: 'hypo-iodine',
    name: 'Hypo vs Iodine',
    class: '12',
    type: 'redox',
    titrant: 'Na2S2O3 (0.1M)',
    analyte: 'I2 (0.05M)',
    indicator: 'Starch',
    initialColor: 'bg-blue-900/80',
    endPointColor: 'bg-transparent',
    equivalencePoint: 10.0,
    description: 'Iodometric titration to estimate strength of Hypo solution.',
    equation: '2Na2S2O3 + I2 → Na2S4O6 + 2NaI'
  },
  {
    id: 'k2cr2o7-mohr',
    name: 'K2Cr2O7 vs Mohr\'s Salt',
    class: '12',
    type: 'redox',
    titrant: 'K2Cr2O7 (0.01M)',
    analyte: 'Mohr\'s Salt (0.1M)',
    indicator: 'Diphenylamine',
    initialColor: 'bg-green-200/20',
    endPointColor: 'bg-blue-800/60',
    equivalencePoint: 16.67,
    description: 'Redox titration using internal indicator.',
    equation: 'Cr2O7^2- + 14H^+ + 6Fe^2+ → 2Cr^3+ + 6Fe^3+ + 7H2O'
  }
];
