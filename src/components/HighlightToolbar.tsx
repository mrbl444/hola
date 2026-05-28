'use client';

import { Highlighter, X } from 'lucide-react';

interface Props {
  position: { x: number; y: number };
  onHighlight: (color: string) => void;
  onClose: () => void;
}

const COLORS = [
  { value: 'bg-yellow-200', label: 'Amarillo', hex: '#fef08a' },
  { value: 'bg-green-200', label: 'Verde', hex: '#bbf7d0' },
  { value: 'bg-blue-200', label: 'Azul', hex: '#bfdbfe' },
  { value: 'bg-pink-200', label: 'Rosa', hex: '#fbcfe8' },
];

export default function HighlightToolbar({ position, onHighlight, onClose }: Props) {
  return (
    <div
      className="fixed z-40 bg-white rounded-xl shadow-2xl border border-stone-200 p-2 flex items-center gap-1.5"
      style={{ top: position.y - 60, left: position.x - 80 }}
    >
      <Highlighter size={14} className="text-stone-500 ml-1" />
      {COLORS.map((c) => (
        <button
          key={c.value}
          title={c.label}
          onClick={() => onHighlight(c.value)}
          className="w-6 h-6 rounded-full border-2 border-white shadow hover:scale-110 transition-transform"
          style={{ backgroundColor: c.hex }}
        />
      ))}
      <button onClick={onClose} className="ml-1 text-stone-400 hover:text-stone-600">
        <X size={14} />
      </button>
    </div>
  );
}
