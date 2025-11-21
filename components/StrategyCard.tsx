import React from 'react';
import { StrategyItem } from '../types';
import { Terminal, Copy, Tag, Sparkles, Zap, Database } from 'lucide-react';

interface Props {
  item: StrategyItem;
}

const ModelIconMap = {
  Thinking: Sparkles,
  Instant: Zap,
  RAG: Database,
  Any: Terminal
};

export const StrategyCard: React.FC<Props> = ({ item }) => {
  const ModelIcon = item.modelFocus ? ModelIconMap[item.modelFocus] : Terminal;

  const copyToClipboard = () => {
    if (item.promptCode) {
      navigator.clipboard.writeText(item.promptCode);
      // Optional: Add toast notification logic here
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 group">
      {/* Header */}
      <div className="p-5 flex justify-between items-start">
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm">
            #{item.id}
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">
              {item.title}
            </h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {item.tags.map(tag => (
                <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                  <Tag size={10} className="mr-1" />
                  {tag}
                </span>
              ))}
              {item.modelFocus && (
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border
                  ${item.modelFocus === 'Thinking' ? 'bg-purple-50 text-purple-700 border-purple-200' : 
                    item.modelFocus === 'Instant' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                    'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                  <ModelIcon size={10} className="mr-1" />
                  {item.modelFocus}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pb-4 flex-grow">
        <p className="text-sm text-slate-600 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Code/Prompt Section */}
      {item.promptCode && (
        <div className="mt-auto mx-4 mb-4">
          <div className="relative bg-slate-900 rounded-lg p-3 overflow-hidden group/code">
            <code className="text-xs text-green-400 font-mono block break-words leading-relaxed pr-6">
              {item.promptCode}
            </code>
            <button 
              onClick={copyToClipboard}
              className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white opacity-0 group-hover/code:opacity-100 transition-opacity"
              title="Copy Prompt"
            >
              <Copy size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};