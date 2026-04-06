import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FlaskConical, 
  FlaskRound, 
  Beaker as BeakerIcon, 
  Search, 
  Plus, 
  Zap, 
  RotateCcw, 
  Trash2, 
  ArrowRightLeft,
  Info,
  Thermometer,
  Activity,
  Shield,
  Droplets,
  BookOpen,
  Database,
  ChevronRight,
  Droplet
} from 'lucide-react';
import { ALL_SUBSTANCES, Substance } from './constants';
import { getReactionExplanation } from './services/geminiService';
import PeriodicTable from './components/PeriodicTable';

type GlasswareType = 'erlenmeyer' | 'round' | 'beaker';
type TabType = 'reagents' | 'compounds' | 'catalysts' | 'elements';
type ViewMode = 'lab' | 'titration';

interface GlasswareState {
  id: string;
  type: GlasswareType;
  contents: Substance[];
  amount: number;
}

import { TITRATION_EXPERIMENTS, TitrationExperiment } from './data/titrationData';
import TitrationCurve from './components/TitrationCurve';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('lab');
  const [activeTab, setActiveTab] = useState<TabType>('reagents');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubstance, setSelectedSubstance] = useState<Substance | null>(null);
  const [temperature, setTemperature] = useState(25);
  const [glassware, setGlassware] = useState<GlasswareState[]>([
    { id: 'g1', type: 'beaker', contents: [], amount: 0 },
  ]);
  const [activeGlasswareId, setActiveGlasswareId] = useState<string>('g1');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [rightTab, setRightTab] = useState<'PROP' | 'PH' | 'RESULT' | 'AI'>('AI');
  const [showPeriodicTable, setShowPeriodicTable] = useState(false);

  // Titration specific state
  const [selectedTitration, setSelectedTitration] = useState<TitrationExperiment | null>(null);
  const [titrationVolume, setTitrationVolume] = useState(0);
  const [isTitrating, setIsTitrating] = useState(false);
  const [titrationSpeed, setTitrationSpeed] = useState(0); // 0: stopped, 1: slow, 2: fast

  const titrationData = useMemo(() => {
    if (!selectedTitration) return [];
    const data = [];
    for (let v = 0; v <= 50; v += 0.5) {
      // Simplified pH calculation for strong acid-strong base
      let ph = 7;
      if (selectedTitration.id === 'hcl-naoh') {
        if (v < 20) ph = -Math.log10(0.1 * (20 - v) / (20 + v));
        else if (v > 20) ph = 14 + Math.log10(0.1 * (v - 20) / (20 + v));
        else ph = 7;
      } else {
        // Placeholder for other titrations
        ph = 7 + (v - 20) * 0.2;
      }
      data.push({ volume: v, ph: Math.max(0, Math.min(14, ph)) });
    }
    return data;
  }, [selectedTitration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (titrationSpeed > 0) {
      interval = setInterval(() => {
        setTitrationVolume(prev => {
          const increment = titrationSpeed * 0.01; // Speed 1-10 mapped to 0.01-0.1 ml/step
          const next = prev + increment;
          if (next >= 50) {
            setTitrationSpeed(0);
            return 50;
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [titrationSpeed]);

  const filteredSubstances = useMemo(() => {
    return ALL_SUBSTANCES.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.formula.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = s.category === activeTab.slice(0, -1) || (activeTab === 'reagents' && s.category === 'reagent');
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  const activeGlassware = glassware.find(g => g.id === activeGlasswareId);

  const addSubstance = (substance: Substance) => {
    setGlassware(prev => prev.map(g => {
      if (g.id === activeGlasswareId) {
        if (g.contents.find(c => c.id === substance.id)) return g;
        return { 
          ...g, 
          contents: [...g.contents, substance],
          amount: Math.min(g.amount + 50, 500)
        };
      }
      return g;
    }));
    setLogs(prev => [`Added ${substance.name} to ${activeGlassware?.type}`, ...prev]);
  };

  const handleReact = async () => {
    if (!activeGlassware || activeGlassware.contents.length < 2) return;
    setIsLoading(true);
    setRightTab('AI');
    const names = activeGlassware.contents.map(c => c.name);
    const result = await getReactionExplanation(names);
    setExplanation(result || "No reaction");
    setIsLoading(false);
    setLogs(prev => [`Reaction calculated: ${result}`, ...prev]);
  };

  const clearGlassware = (id: string) => {
    setGlassware(prev => prev.map(g => g.id === id ? { ...g, contents: [], amount: 0 } : g));
    setExplanation(null);
  };

  const resetLab = () => {
    setGlassware([{ id: 'g1', type: 'beaker', contents: [], amount: 0 }]);
    setExplanation(null);
    setLogs(["Lab reset."]);
  };

  const getLiquidColor = (contents: Substance[]) => {
    if (contents.length === 0) return 'bg-white/10';
    const hasNaOH = contents.some(c => c.id === 'naoh');
    const hasPhenol = contents.some(c => c.id === 'phenolphthalein');
    if (hasNaOH && hasPhenol) return 'bg-pink-500/80';
    const hasCuSO4 = contents.some(c => c.id === 'cuso4');
    if (hasCuSO4) return 'bg-blue-600/80';
    const hasKMnO4 = contents.some(c => c.id === 'kmno4');
    if (hasKMnO4) return 'bg-purple-800/80';
    return contents[contents.length - 1].color;
  };

  return (
    <div className="min-h-screen bg-[#020817] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-slate-800/50 flex items-center justify-between px-6 bg-[#020817]/80 backdrop-blur-xl z-50">
        <div className="flex items-center gap-2">
          <img src="https://i.pinimg.com/originals/d2/50/1e/d2501e62a36f1cb02243f1caebff904a.jpg" alt="Logo" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
          <div className="text-cyan-400 font-black text-xl tracking-tighter flex items-center gap-1">
            CHEM<span className="text-white">LAB C9</span>
          </div>
        </div>
        
        <nav className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
          <button 
            onClick={() => setViewMode('lab')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'lab' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <FlaskConical className="w-4 h-4" />
            LAB
          </button>
          <button 
            onClick={() => setViewMode('titration')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${viewMode === 'titration' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            <Droplet className="w-4 h-4" />
            TITRATION
          </button>
        </nav>

        <div className="w-32" /> {/* Spacer */}
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Chemicals */}
        <aside className="w-72 border-r border-slate-800/50 bg-[#020817]/50 flex flex-col">
          <div className="p-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                placeholder="Search chemicals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
              />
            </div>

            <button
              onClick={() => setShowPeriodicTable(true)}
              className="w-full py-2 px-4 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-bold hover:bg-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Database className="w-4 h-4" />
              Periodic Table
            </button>

            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-900/50 rounded-lg border border-slate-800">
              {(['reagents', 'compounds', 'catalysts', 'elements'] as TabType[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-1.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${activeTab === tab ? 'bg-slate-800 text-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 custom-scrollbar">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{activeTab}</div>
            {filteredSubstances.map(sub => (
              <motion.button
                key={sub.id}
                whileHover={{ x: 4 }}
                onClick={() => {
                  setSelectedSubstance(sub);
                  addSubstance(sub);
                }}
                className="w-full group flex items-center gap-3 p-2 rounded-xl bg-slate-900/30 border border-slate-800/50 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all text-left"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border border-white/5 shadow-inner text-[10px] font-bold ${sub.color}`}>
                  {sub.symbol || sub.formula.slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-200 truncate group-hover:text-cyan-400 transition-colors">{sub.name}</div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">{sub.type || sub.category}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </aside>

        {/* Center: Lab Bench */}
        <main className="flex-1 bg-[#020817] relative flex flex-col">
          {/* Lab Controls */}
          <div className="h-16 border-b border-slate-800/30 flex items-center justify-between px-8 bg-slate-900/20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Amount</span>
                <span className="text-cyan-400 font-mono font-bold">50</span>
                <span className="text-[10px] text-slate-500">ml</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => selectedSubstance && addSubstance(selectedSubstance)} className="h-9 px-4 bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 rounded-lg text-xs font-bold hover:bg-cyan-600/30 transition-all flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add
                </button>
                <button onClick={handleReact} className="h-9 px-4 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-600/30 transition-all flex items-center gap-2">
                  <Zap className="w-4 h-4" /> React
                </button>
                <button className="h-9 px-4 bg-slate-800/50 text-slate-300 border border-slate-700 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                  <ArrowRightLeft className="w-4 h-4" /> Pour
                </button>
                <button onClick={() => clearGlassware(activeGlasswareId)} className="h-9 px-4 bg-rose-600/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold hover:bg-rose-600/30 transition-all flex items-center gap-2">
                  <Trash2 className="w-4 h-4" /> Clear
                </button>
                <button onClick={resetLab} className="h-9 px-4 bg-slate-800/50 text-slate-300 border border-slate-700 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Reset Lab
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Temperature</span>
                <span className="text-rose-400 font-mono font-bold">{temperature}°C</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                value={temperature} 
                onChange={(e) => setTemperature(parseInt(e.target.value))}
                className="w-32 accent-rose-500" 
              />
            </div>
          </div>

          {/* Lab Area */}
          <div className="flex-1 relative overflow-hidden flex items-center justify-center gap-12">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Glassware Render */}
            <AnimatePresence mode="wait">
              {glassware.map((g) => (
                <motion.div 
                  key={g.id}
                  initial={{ scale: 0, opacity: 0, y: 50 }}
                  animate={{ scale: 1.2, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0, y: 50 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 100 }}
                  onClick={() => setActiveGlasswareId(g.id)}
                  className={`relative cursor-pointer transition-all duration-500 group ${activeGlasswareId === g.id ? 'scale-125' : 'opacity-40 grayscale hover:opacity-70'}`}
                >
                  {/* Glassware Shape */}
                  <div className="relative">
                    <div className="w-48 h-64 border-x-2 border-b-2 border-white/20 rounded-b-lg relative overflow-hidden">
                      <motion.div 
                        animate={{ height: `${(g.amount / 500) * 100}%` }}
                        className={`absolute bottom-0 left-0 right-0 transition-colors duration-1000 ${getLiquidColor(g.contents)}`}
                      />
                    </div>
                    {/* Reflection Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                  </div>

                  {/* Label */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">
                    Active Beaker
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Titration Overlay */}
            {viewMode === 'titration' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-[#020817] z-40 flex flex-col lg:flex-row overflow-hidden"
              >
                {/* Left: Experiment Selection */}
                <div className="w-full lg:w-80 border-r border-slate-800 p-6 flex flex-col gap-6 bg-slate-900/20">
                  <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Titration Topics</h3>
                    <div className="space-y-2">
                      {TITRATION_EXPERIMENTS.map(exp => (
                        <button
                          key={exp.id}
                          onClick={() => {
                            setSelectedTitration(exp);
                            setTitrationVolume(0);
                            setTitrationSpeed(0);
                          }}
                          className={`w-full p-3 rounded-xl border text-left transition-all ${
                            selectedTitration?.id === exp.id 
                              ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400' 
                              : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="text-xs font-bold">{exp.name}</div>
                          <div className="text-[10px] opacity-60 mt-1 flex justify-between">
                            <span>Class {exp.class}</span>
                            <span className="uppercase">{exp.type}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setViewMode('lab')}
                    className="w-full py-3 bg-slate-800 rounded-xl text-xs font-bold hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Back to Lab
                  </button>
                </div>

                {/* Center: Realistic Animation Area */}
                <div className="flex-1 relative flex items-center justify-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-[#020817] to-[#020817]">
                  {!selectedTitration ? (
                    <div className="text-slate-600 flex flex-col items-center gap-4">
                      <Droplet className="w-16 h-16 opacity-20 animate-bounce" />
                      <div className="text-sm font-bold uppercase tracking-widest">Select a titration topic to begin</div>
                    </div>
                  ) : (
                    <div className="relative flex flex-col items-center">
                      {/* Burette Stand */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-1 h-[600px] bg-slate-700/50" />
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-64 h-4 bg-slate-800 rounded-full" />
                      
                      {/* Burette */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">
                          {selectedTitration.titrant}
                        </div>
                        <div className="w-6 h-[400px] border-x-2 border-white/30 relative bg-white/5 shadow-inner rounded-t-sm">
                          {/* Liquid in Burette */}
                          <motion.div 
                            animate={{ height: `${Math.max(0, 100 - (titrationVolume / 50) * 100)}%` }}
                            className="absolute bottom-0 left-0 right-0 bg-white/20 backdrop-blur-[1px]"
                          />
                          {/* Graduations */}
                          <div className="absolute inset-0 flex flex-col justify-between py-4 px-1 opacity-40">
                            {Array.from({ length: 51 }).map((_, i) => (
                              <div key={i} className={`h-[1px] bg-white ${i % 5 === 0 ? 'w-full' : 'w-1/2 ml-auto'}`} />
                            ))}
                          </div>
                          {/* Volume Labels */}
                          <div className="absolute left-full ml-2 inset-y-0 flex flex-col justify-between py-4 text-[8px] text-slate-500 font-mono">
                            {[0, 10, 20, 30, 40, 50].map(v => <span key={v}>{v}</span>)}
                          </div>
                        </div>

                        {/* Stopcock Assembly */}
                        <div className="w-10 h-10 bg-slate-800 rounded-full my-1 relative border border-slate-700 shadow-lg flex items-center justify-center">
                          <motion.button 
                            animate={{ rotate: titrationSpeed === 0 ? 0 : titrationSpeed === 1 ? 45 : 90 }}
                            onClick={() => setTitrationSpeed(prev => (prev + 1) % 3)}
                            className="w-2 h-12 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)] cursor-pointer"
                          />
                        </div>

                        {/* Tip */}
                        <div className="w-2 h-12 bg-white/20 border-x border-white/10 rounded-b-full" />

                        {/* Drip Animation */}
                        {titrationSpeed > 0 && (
                          <motion.div 
                            animate={{ y: [0, 120], opacity: [1, 0], scale: [1, 0.5] }}
                            transition={{ repeat: Infinity, duration: titrationSpeed === 1 ? 0.6 : 0.2 }}
                            className="w-1.5 h-3 bg-white/40 rounded-full absolute top-[460px]"
                          />
                        )}
                      </div>

                        {/* Conical Flask */}
                        <div className="mt-24 relative">
                          {titrationVolume >= selectedTitration.equivalencePoint && (
                            <motion.div 
                              initial={{ opacity: 0, y: -20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 rounded-full text-emerald-400 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap"
                            >
                              Titration Complete
                            </motion.div>
                          )}
                          <div className="w-40 h-48 border-2 border-white/20 relative overflow-hidden shadow-2xl" 
                               style={{ clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)' }}>
                            {/* Liquid in Flask */}
                            <motion.div 
                              animate={{ 
                                backgroundColor: titrationVolume >= selectedTitration.equivalencePoint - 0.5 && titrationVolume <= selectedTitration.equivalencePoint + 0.5
                                  ? 'rgba(236, 72, 153, 0.7)' // More distinct intermediate color
                                  : titrationVolume > selectedTitration.equivalencePoint + 0.5
                                    ? selectedTitration.endPointColor.replace('bg-', '').replace('/60', '').replace('/50', '').replace('/40', '').replace('/30', '')
                                    : selectedTitration.initialColor.replace('bg-', '').replace('/20', '').replace('/40', ''),
                                height: '40%'
                              }}
                              className={`absolute bottom-0 left-0 right-0 transition-colors duration-300 ${
                                titrationVolume >= selectedTitration.equivalencePoint 
                                  ? selectedTitration.endPointColor 
                                  : selectedTitration.initialColor
                              }`}
                            >
                              {/* Swirling effect */}
                              <motion.div 
                                animate={{ x: [-10, 10, -10] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="absolute inset-0 opacity-30 bg-gradient-to-t from-white/30 to-transparent"
                              />
                            </motion.div>
                          </div>
                        {/* Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" 
                             style={{ clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)' }} />
                        
                        {/* Analyte Label */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">
                          {selectedTitration.analyte}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Experiment Info & Controls */}
                <div className="w-full lg:w-96 border-l border-slate-800 p-6 bg-slate-900/20 flex flex-col gap-6">
                  {selectedTitration && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col gap-6">
                      <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                        <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Experiment Info</div>
                        <h3 className="text-lg font-bold text-white">{selectedTitration.name}</h3>
                        <p className="text-[11px] text-slate-300 leading-relaxed mt-2">{selectedTitration.description}</p>
                        <div className="mt-3 p-2 bg-black/30 rounded font-mono text-[10px] text-cyan-400 break-words">
                          {selectedTitration.equation}
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                          <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                            <div className="text-[9px] font-bold text-slate-500 uppercase">Titrant</div>
                            <div className="text-[11px] text-white font-bold">{selectedTitration.titrant}</div>
                          </div>
                          <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                            <div className="text-[9px] font-bold text-slate-500 uppercase">Analyte</div>
                            <div className="text-[11px] text-white font-bold">{selectedTitration.analyte}</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-4">
                        <div className="grid grid-cols-2 gap-4 w-full">
                          <div className="px-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col items-center">
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Titrant Vol (ml)</div>
                            <input 
                              type="number"
                              value={titrationVolume.toFixed(2)}
                              onChange={(e) => setTitrationVolume(Math.max(0, Math.min(50, parseFloat(e.target.value) || 0)))}
                              className="text-2xl font-mono font-black text-cyan-400 tracking-tighter bg-transparent w-full text-center focus:outline-none"
                            />
                          </div>
                          <div className="px-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col items-center">
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">pH Value</div>
                            <div className="text-2xl font-mono font-black text-cyan-400 tracking-tighter">
                              {titrationData.find(d => Math.abs(d.volume - titrationVolume) < 0.3)?.ph.toFixed(2) || '7.00'}
                            </div>
                          </div>
                        </div>

                        <div className="w-full">
                          <TitrationCurve data={titrationData} currentVolume={titrationVolume} />
                        </div>

                        <div className="w-full space-y-2">
                          <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                            <span>Speed</span>
                            <span>{titrationSpeed}</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="10"
                            value={titrationSpeed}
                            onChange={(e) => setTitrationSpeed(parseInt(e.target.value))}
                            className="w-full accent-cyan-500"
                          />
                        </div>

                        <div className="flex gap-2 w-full">
                          <button 
                            onClick={() => setTitrationVolume(0)}
                            className="flex-1 py-3 bg-slate-800 rounded-xl text-xs font-bold hover:bg-slate-700 transition-all"
                          >
                            Reset
                          </button>
                          <button 
                            onClick={() => setTitrationSpeed(titrationSpeed === 0 ? 5 : 0)}
                            className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${titrationSpeed > 0 ? 'bg-rose-500 text-white' : 'bg-cyan-500 text-white'}`}
                          >
                            {titrationSpeed > 0 ? 'Stop' : 'Start'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom Status Bar */}
          <footer className="h-8 border-t border-slate-800/50 bg-[#020817] flex items-center justify-between px-6 text-[10px] font-bold tracking-wider">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <span className="text-slate-500 uppercase">Status:</span>
                <span className="text-emerald-400 uppercase">Ready</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1">
                <span className="text-slate-500 uppercase">pH:</span>
                <span className="text-cyan-400">7.0</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 uppercase">Press:</span>
                <span className="text-cyan-400">101.3 kPa</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500 uppercase">Safety:</span>
                <span className="text-emerald-400">High</span>
              </div>
            </div>
          </footer>
        </main>

        {/* Right Sidebar: Properties & AI */}
        <aside className="w-80 border-l border-slate-800/50 bg-[#020817]/50 flex flex-col">
          <div className="flex border-b border-slate-800/50">
            {(['PROP', 'PH', 'RESULT', 'AI'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setRightTab(tab)}
                className={`flex-1 py-3 text-[10px] font-bold tracking-widest transition-all border-b-2 ${rightTab === tab ? 'text-cyan-400 border-cyan-400 bg-cyan-500/5' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            {rightTab === 'PROP' && (
              <div className="space-y-6">
                {selectedSubstance ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="text-lg font-bold text-white mb-1">{selectedSubstance.name}</h3>
                    <div className="text-cyan-400 font-mono text-sm mb-4">{selectedSubstance.formula}</div>
                    <p className="text-sm text-slate-400 leading-relaxed">{selectedSubstance.description}</p>
                    
                    <div className="mt-8 space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-slate-800">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">State</span>
                        <span className="text-xs text-slate-200 uppercase">{selectedSubstance.state}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-800">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Category</span>
                        <span className="text-xs text-slate-200 uppercase">{selectedSubstance.category}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-600 space-y-4">
                    <Info className="w-12 h-12 opacity-20" />
                    <div className="text-xs font-bold uppercase tracking-widest text-center">Select an item to view properties</div>
                  </div>
                )}
              </div>
            )}

            {rightTab === 'AI' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest mb-4">
                  <Zap className="w-4 h-4" /> Balanced Equation
                </div>
                {isLoading ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-800 rounded animate-pulse w-full" />
                    <div className="h-4 bg-slate-800 rounded animate-pulse w-5/6" />
                  </div>
                ) : explanation ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 border rounded-xl text-center font-mono text-lg break-words ${explanation.startsWith("Error") ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'}`}
                  >
                    {explanation}
                  </motion.div>
                ) : (
                  <div className="text-xs text-slate-500 italic">Mix substances to calculate the balanced equation.</div>
                )}
              </div>
            )}
          </div>

          {/* Reaction Log */}
          <div className="h-48 border-t border-slate-800/50 bg-black/20 flex flex-col">
            <div className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800/50">Reaction Log</div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
              {logs.map((log, i) => (
                <div key={i} className="text-[10px] font-mono text-slate-400 flex gap-2">
                  <span className="text-cyan-500/50">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
        input[type="range"] {
          -webkit-appearance: none;
          background: #1e293b;
          height: 4px;
          border-radius: 2px;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          background: #f43f5e;
          border-radius: 50%;
          cursor: pointer;
        }
        .grid-cols-18 {
          grid-template-columns: repeat(18, minmax(0, 1fr));
        }
      `}</style>

      <AnimatePresence>
        {showPeriodicTable && (
          <PeriodicTable 
            onClose={() => setShowPeriodicTable(false)} 
            onSelectElement={(el) => {
              addSubstance(el);
              setSelectedSubstance(el);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
//made by Keshav Trivedi 
//contact number 982676111