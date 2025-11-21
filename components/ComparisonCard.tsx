import React from 'react';
import { ComparisonPoint } from '../types';
import { Brain, Cpu, Database, Gauge, Command } from 'lucide-react';

interface Props {
  data: ComparisonPoint;
}

const IconMap: Record<string, React.ElementType> = {
  Philosophy: Brain,
  Cpu: Cpu,
  Database: Database,
  Gauge: Gauge,
  Command: Command
};

export const ComparisonCard: React.FC<Props> = ({ data }) => {
  const Icon = IconMap[data.icon] || Brain;

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
          <Icon size={20} />
        </div>
        <h3 className="font-bold text-slate-700 text-lg">{data.feature}</h3>
      </div>
      <div className="grid grid-cols-2 divide-x divide-slate-100">
        <div className="p-4 space-y-2">
          <span className="text-xs font-bold text-blue-500 tracking-wider uppercase block">GPT-5.1</span>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">{data.gpt}</p>
        </div>
        <div className="p-4 space-y-2 bg-indigo-50/30">
          <span className="text-xs font-bold text-indigo-500 tracking-wider uppercase block">Gemini 3.0 Pro</span>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">{data.gemini}</p>
        </div>
      </div>
    </div>
  );
};