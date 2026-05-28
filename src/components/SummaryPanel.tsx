'use client';

import { useState } from 'react';
import { X, List, AlignLeft, FileText } from 'lucide-react';
import type { Summary } from '@/data/encyclicals';

interface Props {
  summary: Summary;
  onClose: () => void;
}

type Tab = 'short' | 'medium' | 'keyPoints';

export default function SummaryPanel({ summary, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('short');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <h2 className="text-lg font-bold text-stone-800">Resumen del documento</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-stone-100 text-stone-500">
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-stone-200 px-6">
          {([
            { key: 'short', label: 'Breve', Icon: FileText },
            { key: 'medium', label: 'Completo', Icon: AlignLeft },
            { key: 'keyPoints', label: 'Puntos clave', Icon: List },
          ] as { key: Tab; label: string; Icon: React.ElementType }[]).map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === key
                  ? 'border-red-700 text-red-700'
                  : 'border-transparent text-stone-500 hover:text-stone-700'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'short' && (
            <p className="text-stone-700 leading-relaxed text-base">{summary.short}</p>
          )}
          {tab === 'medium' && (
            <div className="space-y-4">
              {summary.medium.split('\n\n').map((para, i) => (
                <p key={i} className="text-stone-700 leading-relaxed">{para}</p>
              ))}
            </div>
          )}
          {tab === 'keyPoints' && (
            <ul className="space-y-3">
              {summary.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-stone-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
