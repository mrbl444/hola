'use client';

import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Summary } from '@/data/encyclicals';
import SummaryPanel from '@/components/SummaryPanel';

interface Props {
  summary: Summary;
}

export default function SummaryButton({ summary }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg text-sm font-medium transition-colors"
      >
        <BookOpen size={15} /> Ver resumen
      </button>
      {open && <SummaryPanel summary={summary} onClose={() => setOpen(false)} />}
    </>
  );
}
