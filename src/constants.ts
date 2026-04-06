import { PERIODIC_TABLE_DATA } from './data/elements';

export interface Substance {
  id: string;
  name: string;
  symbol?: string;
  formula: string;
  color: string;
  state: 'liquid' | 'solid' | 'gas';
  description: string;
  category: 'reagent' | 'compound' | 'catalyst' | 'element';
  type?: string; // e.g., 'ACID', 'BASE', 'SALT', 'METAL'
}

export const ELEMENTS: Substance[] = PERIODIC_TABLE_DATA;

export const CHEMICALS: Substance[] = [
  // Acids
  { id: 'hcl', name: 'Hydrochloric Acid', formula: 'HCl', color: 'bg-blue-100/40', state: 'liquid', description: 'Strong mineral acid.', category: 'reagent', type: 'ACID' },
  { id: 'h2so4', name: 'Sulfuric Acid', formula: 'H2SO4', color: 'bg-yellow-100/40', state: 'liquid', description: 'Strong, dehydrating acid.', category: 'reagent', type: 'ACID' },
  { id: 'hno3', name: 'Nitric Acid', formula: 'HNO3', color: 'bg-orange-100/40', state: 'liquid', description: 'Strong oxidizing acid.', category: 'reagent', type: 'ACID' },
  { id: 'ch3ooh', name: 'Acetic Acid', formula: 'CH3COOH', color: 'bg-white/30', state: 'liquid', description: 'Weak organic acid (vinegar).', category: 'reagent', type: 'ACID' },
  
  // Bases
  { id: 'naoh', name: 'Sodium Hydroxide', formula: 'NaOH', color: 'bg-white/80', state: 'liquid', description: 'Strong base (caustic soda).', category: 'reagent', type: 'BASE' },
  { id: 'koh', name: 'Potassium Hydroxide', formula: 'KOH', color: 'bg-white/70', state: 'liquid', description: 'Strong base (caustic potash).', category: 'reagent', type: 'BASE' },
  { id: 'nh4oh', name: 'Ammonium Hydroxide', formula: 'NH4OH', color: 'bg-blue-50/40', state: 'liquid', description: 'Weak base, pungent smell.', category: 'reagent', type: 'BASE' },
  
  // Salts
  { id: 'nacl', name: 'Sodium Chloride', formula: 'NaCl', color: 'bg-white/90', state: 'solid', description: 'Common table salt.', category: 'reagent', type: 'SALT' },
  { id: 'agno3', name: 'Silver Nitrate', formula: 'AgNO3', color: 'bg-gray-200/40', state: 'liquid', description: 'Used to test for halides.', category: 'reagent', type: 'SALT' },
  { id: 'bacl2', name: 'Barium Chloride', formula: 'BaCl2', color: 'bg-white/60', state: 'liquid', description: 'Used to test for sulfates.', category: 'reagent', type: 'SALT' },
  { id: 'pbno32', name: 'Lead(II) Nitrate', formula: 'Pb(NO3)2', color: 'bg-white/50', state: 'liquid', description: 'Toxic salt solution.', category: 'reagent', type: 'SALT' },
  { id: 'fecl3', name: 'Iron(III) Chloride', formula: 'FeCl3', color: 'bg-orange-800/60', state: 'liquid', description: 'Yellow-brown solution.', category: 'reagent', type: 'SALT' },
  { id: 'cuso4', name: 'Copper Sulfate', formula: 'CuSO4', color: 'bg-blue-600/80', state: 'liquid', description: 'Bright blue solution.', category: 'reagent', type: 'SALT' },
  { id: 'ki', name: 'Potassium Iodide', formula: 'KI', color: 'bg-yellow-200/30', state: 'liquid', description: 'Clear solution.', category: 'reagent', type: 'SALT' },
  { id: 'na2co3', name: 'Sodium Carbonate', formula: 'Na2CO3', color: 'bg-white/70', state: 'solid', description: 'Washing soda.', category: 'reagent', type: 'CARBONATE' },
  { id: 'caco3', name: 'Calcium Carbonate', formula: 'CaCO3', color: 'bg-slate-100', state: 'solid', description: 'Limestone / Marble chips.', category: 'compound', type: 'CARBONATE' },
  
  // Indicators
  { id: 'phenolphthalein', name: 'Phenolphthalein', formula: 'C20H14O4', color: 'bg-transparent', state: 'liquid', description: 'pH indicator (Pink in base).', category: 'reagent', type: 'INDICATOR' },
  { id: 'methylorange', name: 'Methyl Orange', formula: 'C14H14N3NaO3S', color: 'bg-orange-500/80', state: 'liquid', description: 'pH indicator (Red in acid).', category: 'reagent', type: 'INDICATOR' },
  { id: 'bromothymol', name: 'Bromothymol Blue', formula: 'C27H28Br2O5S', color: 'bg-blue-800/80', state: 'liquid', description: 'pH indicator (Yellow in acid).', category: 'reagent', type: 'INDICATOR' },
  
  // Oxidants & Others
  { id: 'kmno4', name: 'Potassium Permanganate', formula: 'KMnO4', color: 'bg-purple-800/80', state: 'liquid', description: 'Strong purple oxidant.', category: 'reagent', type: 'OXIDANT' },
  { id: 'h2o2', name: 'Hydrogen Peroxide', formula: 'H2O2', color: 'bg-blue-50/30', state: 'liquid', description: 'Oxidizing agent.', category: 'reagent', type: 'OXIDANT' },
  
  // Catalysts
  { id: 'mno2', name: 'Manganese Dioxide', formula: 'MnO2', color: 'bg-black', state: 'solid', description: 'Catalyst for H2O2 decomposition.', category: 'catalyst', type: 'OXIDE' },
  { id: 'v2o5', name: 'Vanadium Pentoxide', formula: 'V2O5', color: 'bg-orange-700', state: 'solid', description: 'Catalyst for Contact Process.', category: 'catalyst', type: 'OXIDE' },
  { id: 'fe_cat', name: 'Iron Catalyst', formula: 'Fe', color: 'bg-slate-700', state: 'solid', description: 'Catalyst for Haber Process.', category: 'catalyst', type: 'METAL' },
  { id: 'pt_cat', name: 'Platinum Catalyst', formula: 'Pt', color: 'bg-slate-300', state: 'solid', description: 'Versatile catalyst.', category: 'catalyst', type: 'METAL' },
  { id: 'ni_cat', name: 'Nickel Catalyst', formula: 'Ni', color: 'bg-slate-500', state: 'solid', description: 'Catalyst for hydrogenation.', category: 'catalyst', type: 'METAL' },
  { id: 'pd_cat', name: 'Palladium Catalyst', formula: 'Pd', color: 'bg-slate-400', state: 'solid', description: 'Catalyst for cross-coupling.', category: 'catalyst', type: 'METAL' },
  { id: 'tio2', name: 'Titanium Dioxide', formula: 'TiO2', color: 'bg-white', state: 'solid', description: 'Photocatalyst.', category: 'catalyst', type: 'OXIDE' },

  // More Compounds & Salts
  { id: 'mgso4', name: 'Magnesium Sulfate', formula: 'MgSO4', color: 'bg-white/60', state: 'liquid', description: 'Epsom salt solution.', category: 'compound', type: 'SALT' },
  { id: 'znso4', name: 'Zinc Sulfate', formula: 'ZnSO4', color: 'bg-white/50', state: 'liquid', description: 'Colorless salt solution.', category: 'compound', type: 'SALT' },
  { id: 'alcl3', name: 'Aluminum Chloride', formula: 'AlCl3', color: 'bg-yellow-50/40', state: 'liquid', description: 'Lewis acid catalyst.', category: 'compound', type: 'SALT' },
  { id: 'cucl2', name: 'Copper(II) Chloride', formula: 'CuCl2', color: 'bg-green-600/70', state: 'liquid', description: 'Blue-green solution.', category: 'compound', type: 'SALT' },
  { id: 'agcl', name: 'Silver Chloride', formula: 'AgCl', color: 'bg-white', state: 'solid', description: 'White precipitate.', category: 'compound', type: 'SALT' },
  { id: 'baso4', name: 'Barium Sulfate', formula: 'BaSO4', color: 'bg-white', state: 'solid', description: 'White insoluble salt.', category: 'compound', type: 'SALT' },
  { id: 'pbcl2', name: 'Lead(II) Chloride', formula: 'PbCl2', color: 'bg-white', state: 'solid', description: 'White precipitate.', category: 'compound', type: 'SALT' },
  { id: 'nh4cl', name: 'Ammonium Chloride', formula: 'NH4Cl', color: 'bg-white/40', state: 'liquid', description: 'Weakly acidic salt.', category: 'compound', type: 'SALT' },
  { id: 'kcl', name: 'Potassium Chloride', formula: 'KCl', color: 'bg-white/30', state: 'liquid', description: 'Common salt.', category: 'compound', type: 'SALT' },
  { id: 'nahco3', name: 'Sodium Bicarbonate', formula: 'NaHCO3', color: 'bg-white/80', state: 'solid', description: 'Baking soda.', category: 'compound', type: 'CARBONATE' },
  { id: 'khco3', name: 'Potassium Bicarbonate', formula: 'KHCO3', color: 'bg-white/70', state: 'solid', description: 'Potassium acid carbonate.', category: 'compound', type: 'CARBONATE' },
  { id: 'cuo', name: 'Copper(II) Oxide', formula: 'CuO', color: 'bg-black', state: 'solid', description: 'Black metal oxide.', category: 'compound', type: 'OXIDE' },
  { id: 'zno', name: 'Zinc Oxide', formula: 'ZnO', color: 'bg-white', state: 'solid', description: 'White metal oxide.', category: 'compound', type: 'OXIDE' },
  { id: 'mgo', name: 'Magnesium Oxide', formula: 'MgO', color: 'bg-white', state: 'solid', description: 'White basic oxide.', category: 'compound', type: 'OXIDE' },
  { id: 'al2o3', name: 'Aluminum Oxide', formula: 'Al2O3', color: 'bg-white', state: 'solid', description: 'Amphoteric oxide.', category: 'compound', type: 'OXIDE' },
  { id: 'c2h5oh', name: 'Ethanol', formula: 'C2H5OH', color: 'bg-white/20', state: 'liquid', description: 'Common alcohol.', category: 'compound', type: 'ORGANIC' },
  { id: 'ch3coona', name: 'Sodium Acetate', formula: 'CH3COONa', color: 'bg-white/60', state: 'liquid', description: 'Salt of acetic acid.', category: 'compound', type: 'SALT' },
  { id: 'c6h12o6', name: 'Glucose', formula: 'C6H12O6', color: 'bg-white/40', state: 'liquid', description: 'Simple sugar.', category: 'compound', type: 'ORGANIC' },
  { id: 'c12h22o11', name: 'Sucrose', formula: 'C12H22O11', color: 'bg-white/50', state: 'solid', description: 'Table sugar.', category: 'compound', type: 'ORGANIC' },
  { id: 'feso4', name: 'Iron(II) Sulfate', formula: 'FeSO4', color: 'bg-green-200/60', state: 'liquid', description: 'Pale green solution.', category: 'compound', type: 'SALT' },
];

export const ALL_SUBSTANCES = [...CHEMICALS, ...ELEMENTS];
