'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import type { Chapter } from '@/data/encyclicals';
import type { Highlight } from '@/lib/highlight';
import { saveHighlight, getHighlights, deleteHighlight } from '@/lib/highlight';
import HighlightToolbar from './HighlightToolbar';
import ShareBar from './ShareBar';
import { Trash2 } from 'lucide-react';

interface Props {
  chapters: Chapter[];
  slug: string;
  pageUrl: string;
}

type TextNode = string | React.ReactElement;

function applyHighlightsToText(text: string, highlights: Highlight[]): React.ReactNode {
  let result: TextNode[] = [text];
  for (const h of highlights) {
    const next: TextNode[] = [];
    for (const node of result) {
      if (typeof node !== 'string') { next.push(node); continue; }
      const idx = node.indexOf(h.text);
      if (idx === -1) { next.push(node); continue; }
      if (idx > 0) next.push(node.slice(0, idx));
      next.push(
        <mark key={h.id} className={`${h.color} rounded px-0.5 cursor-pointer`} title="Clic para eliminar marcado" onClick={() => deleteHighlight(h.id)}>
          {h.text}
        </mark>
      );
      const rest = node.slice(idx + h.text.length);
      if (rest) next.push(rest);
    }
    result = next;
  }
  return <>{result}</>;
}

export default function TextViewer({ chapters, slug, pageUrl }: Props) {
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.id ?? '');
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [toolbar, setToolbar] = useState<{ x: number; y: number; text: string } | null>(null);
  const [selectedText, setSelectedText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHighlights(getHighlights(slug));
  }, [slug]);

  const refreshHighlights = useCallback(() => {
    setHighlights(getHighlights(slug));
  }, [slug]);

  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection();
    const text = sel?.toString().trim() ?? '';
    if (text.length < 5) { setToolbar(null); setSelectedText(''); return; }
    setSelectedText(text);
    const range = sel!.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    setToolbar({ x: rect.left + rect.width / 2, y: rect.top + window.scrollY, text });
  }, []);

  const handleHighlight = useCallback((color: string) => {
    if (!toolbar) return;
    const h: Highlight = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      slug,
      text: toolbar.text,
      color,
      createdAt: Date.now(),
    };
    saveHighlight(h);
    refreshHighlights();
    setToolbar(null);
    window.getSelection()?.removeAllRanges();
  }, [toolbar, slug, refreshHighlights]);

  const activeChapterData = chapters.find((c) => c.id === activeChapter);

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Chapter nav */}
      <aside className="lg:w-56 flex-shrink-0">
        <div className="sticky top-24">
          <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">Capítulos</h3>
          <nav className="space-y-1">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setActiveChapter(ch.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeChapter === ch.id
                    ? 'bg-red-700 text-white font-medium'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {ch.title}
              </button>
            ))}
          </nav>

          {/* Saved highlights list */}
          {highlights.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">
                Mis marcados ({highlights.length})
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {highlights.map((h) => (
                  <div key={h.id} className={`${h.color} rounded-lg p-2 text-xs text-stone-700 flex justify-between items-start gap-1`}>
                    <span className="line-clamp-2 flex-1">"{h.text}"</span>
                    <button
                      onClick={() => { deleteHighlight(h.id); refreshHighlights(); }}
                      className="text-stone-400 hover:text-red-600 flex-shrink-0 mt-0.5"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main text */}
      <div className="flex-1 min-w-0">
        <div className="mb-4">
          <ShareBar selectedText={selectedText} pageUrl={pageUrl} encyclicalTitle={activeChapterData?.title ?? ''} />
        </div>

        <div
          ref={containerRef}
          onMouseUp={handleMouseUp}
          className="prose prose-stone max-w-none select-text"
        >
          {activeChapterData && (
            <>
              <h2 className="text-xl font-bold text-red-800 mb-6 font-serif">{activeChapterData.title}</h2>
              <div className="space-y-5">
                {activeChapterData.content.map((para, i) => (
                  <p key={i} className="text-stone-700 leading-8 text-base font-serif">
                    {applyHighlightsToText(para, highlights)}
                  </p>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Chapter navigation arrows */}
        <div className="flex justify-between mt-10 pt-6 border-t border-stone-200">
          {chapters.findIndex((c) => c.id === activeChapter) > 0 && (
            <button
              onClick={() => setActiveChapter(chapters[chapters.findIndex((c) => c.id === activeChapter) - 1].id)}
              className="text-sm text-red-700 hover:text-red-900 font-medium"
            >
              ← Capítulo anterior
            </button>
          )}
          <div />
          {chapters.findIndex((c) => c.id === activeChapter) < chapters.length - 1 && (
            <button
              onClick={() => setActiveChapter(chapters[chapters.findIndex((c) => c.id === activeChapter) + 1].id)}
              className="text-sm text-red-700 hover:text-red-900 font-medium"
            >
              Siguiente capítulo →
            </button>
          )}
        </div>
      </div>

      {/* Highlight toolbar */}
      {toolbar && (
        <HighlightToolbar
          position={toolbar}
          onHighlight={handleHighlight}
          onClose={() => setToolbar(null)}
        />
      )}
    </div>
  );
}
