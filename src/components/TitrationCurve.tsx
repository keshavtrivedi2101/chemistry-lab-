import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface TitrationCurveProps {
  data: { volume: number; ph: number }[];
  currentVolume: number;
}

const TitrationCurve: React.FC<TitrationCurveProps> = ({ data, currentVolume }) => {
  return (
    <div className="h-64 w-full bg-slate-900/50 rounded-xl border border-slate-800 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="volume" stroke="#94a3b8" fontSize={10} label={{ value: 'Volume (ml)', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 10 }} />
          <YAxis stroke="#94a3b8" fontSize={10} label={{ value: 'pH', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 10 }} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px' }} />
          <Line type="monotone" dataKey="ph" stroke="#06b6d4" strokeWidth={2} dot={false} />
          <ReferenceLine x={currentVolume} stroke="#f43f5e" strokeDasharray="3 3" />
          <ReferenceLine x={20} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'Eq. Point', position: 'top', fill: '#10b981', fontSize: 10 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TitrationCurve;
