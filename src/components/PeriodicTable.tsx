import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Info } from 'lucide-react';
import { PERIODIC_TABLE_DATA } from '../data/elements';
import { Substance } from '../constants';

interface PeriodicTableProps {
  onClose: () => void;
  onSelectElement: (element: Substance) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  ALKALI_METAL: 'bg-red-500/20 border-red-500/50 text-red-200',
  ALKALINE_EARTH: 'bg-orange-500/20 border-orange-500/50 text-orange-200',
  TRANSITION: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-200',
  POST_TRANSITION: 'bg-green-500/20 border-green-500/50 text-green-200',
  METALLOID: 'bg-teal-500/20 border-teal-500/50 text-teal-200',
  NONMETAL: 'bg-blue-500/20 border-blue-500/50 text-blue-200',
  HALOGEN: 'bg-indigo-500/20 border-indigo-500/50 text-indigo-200',
  NOBLE_GAS: 'bg-purple-500/20 border-purple-500/50 text-purple-200',
  LANTHANIDE: 'bg-pink-500/20 border-pink-500/50 text-pink-200',
  ACTINIDE: 'bg-rose-500/20 border-rose-500/50 text-rose-200',
};

// Simplified grid positions for 118 elements
const getGridPosition = (index: number) => {
  const atomicNumber = index + 1;
  
  // Lanthanides (57-71) and Actinides (89-103) are usually shown separately
  if (atomicNumber >= 57 && atomicNumber <= 71) {
    return { row: 9, col: atomicNumber - 57 + 4 };
  }
  if (atomicNumber >= 89 && atomicNumber <= 103) {
    return { row: 10, col: atomicNumber - 89 + 4 };
  }

  // Standard positions
  if (atomicNumber === 1) return { row: 1, col: 1 };
  if (atomicNumber === 2) return { row: 1, col: 18 };
  
  if (atomicNumber >= 3 && atomicNumber <= 4) return { row: 2, col: atomicNumber - 2 };
  if (atomicNumber >= 5 && atomicNumber <= 10) return { row: 2, col: atomicNumber + 8 };
  
  if (atomicNumber >= 11 && atomicNumber <= 12) return { row: 3, col: atomicNumber - 10 };
  if (atomicNumber >= 13 && atomicNumber <= 18) return { row: 3, col: atomicNumber + 0 };
  
  if (atomicNumber >= 19 && atomicNumber <= 36) return { row: 4, col: atomicNumber - 18 };
  if (atomicNumber >= 37 && atomicNumber <= 54) return { row: 5, col: atomicNumber - 36 };
  
  if (atomicNumber >= 55 && atomicNumber <= 56) return { row: 6, col: atomicNumber - 54 };
  if (atomicNumber >= 72 && atomicNumber <= 86) return { row: 6, col: atomicNumber - 68 };
  
  if (atomicNumber >= 87 && atomicNumber <= 88) return { row: 7, col: atomicNumber - 86 };
  if (atomicNumber >= 104 && atomicNumber <= 118) return { row: 7, col: atomicNumber - 100 };

  return { row: 1, col: 1 };
};

export default function PeriodicTable({ onClose, onSelectElement }: PeriodicTableProps) {
  const [hoveredElement, setHoveredElement] = useState<Substance | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[80vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Info className="w-6 h-6 text-blue-400" />
              Periodic Table of Elements
            </h2>
            <p className="text-slate-400 text-sm">Click an element to add it to your lab bench</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Table Area */}
        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-18 gap-1 min-w-[1000px]">
            {PERIODIC_TABLE_DATA.map((el, idx) => {
              const pos = getGridPosition(idx);
              const colorClass = CATEGORY_COLORS[el.type || ''] || 'bg-slate-800 border-slate-700';
              
              return (
                <motion.button
                  key={el.id}
                  style={{ gridRow: pos.row, gridColumn: pos.col }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.005, type: 'spring', stiffness: 300, damping: 20 }}
                  onMouseEnter={() => setHoveredElement(el)}
                  onMouseLeave={() => setHoveredElement(null)}
                  onClick={() => {
                    onSelectElement(el);
                    onClose();
                  }}
                  className={`aspect-square border rounded flex flex-col items-center justify-center p-1 transition-all hover:scale-110 hover:z-10 hover:shadow-lg ${colorClass}`}
                >
                  <span className="text-[10px] opacity-60 leading-none">{idx + 1}</span>
                  <span className="text-sm font-bold leading-none">{el.symbol}</span>
                  <span className="text-[8px] truncate w-full text-center opacity-80">{el.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Info Panel */}
        <AnimatePresence>
          {hoveredElement && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-6 right-6 w-80 bg-slate-800/90 backdrop-blur border border-slate-600 rounded-xl p-4 shadow-xl pointer-events-none"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-white">{hoveredElement.name}</h3>
                  <p className="text-blue-400 font-mono text-sm">{hoveredElement.formula}</p>
                </div>
                <div className="px-2 py-1 rounded bg-slate-700 text-[10px] text-slate-300 font-bold">
                  {hoveredElement.type?.replace('_', ' ')}
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {hoveredElement.description}
              </p>
              <div className="mt-3 flex gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  hoveredElement.state === 'gas' ? 'bg-blue-500/20 text-blue-400' :
                  hoveredElement.state === 'liquid' ? 'bg-cyan-500/20 text-cyan-400' :
                  'bg-orange-500/20 text-orange-400'
                }`}>
                  {hoveredElement.state}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
