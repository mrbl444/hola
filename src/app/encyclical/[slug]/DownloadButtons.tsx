'use client';

import { useState } from 'react';
import { FileDown, BookMarked, Loader2 } from 'lucide-react';
import type { Encyclical } from '@/data/encyclicals';

interface Props {
  encyclical: Encyclical;
}

export default function DownloadButtons({ encyclical }: Props) {
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingEpub, setLoadingEpub] = useState(false);

  const handlePdf = async () => {
    setLoadingPdf(true);
    try {
      const { downloadPDF } = await import('@/lib/pdf');
      await downloadPDF(encyclical);
    } finally {
      setLoadingPdf(false);
    }
  };

  const handleEpub = async () => {
    setLoadingEpub(true);
    try {
      const { downloadEPUB } = await import('@/lib/epub');
      await downloadEPUB(encyclical);
    } finally {
      setLoadingEpub(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={handlePdf}
        disabled={loadingPdf}
        className="flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors shadow"
      >
        {loadingPdf ? <Loader2 size={15} className="animate-spin" /> : <FileDown size={15} />}
        Descargar PDF
      </button>

      <button
        onClick={handleEpub}
        disabled={loadingEpub}
        className="flex items-center gap-2 px-4 py-2 bg-amber-700 hover:bg-amber-800 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors shadow"
      >
        {loadingEpub ? <Loader2 size={15} className="animate-spin" /> : <BookMarked size={15} />}
        Descargar ebook (EPUB)
      </button>
    </div>
  );
}
