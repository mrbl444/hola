'use client';

import Link from 'next/link';
import { Calendar, BookOpen, ChevronRight } from 'lucide-react';
import type { Encyclical } from '@/data/encyclicals';

interface Props {
  encyclical: Encyclical;
}

export default function EncyclicalCard({ encyclical }: Props) {
  return (
    <Link
      href={`/encyclical/${encyclical.slug}`}
      className="group block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white border border-stone-200"
    >
      {/* Colored header */}
      <div className={`bg-gradient-to-br ${encyclical.color} p-6 relative`}>
        <span className="inline-block text-xs font-semibold bg-white/20 text-white px-3 py-1 rounded-full mb-3">
          {encyclical.type}
        </span>
        <h2 className="text-2xl font-bold text-amber-300 font-serif leading-tight">
          {encyclical.title}
        </h2>
        <p className="text-white/90 italic mt-1 text-sm">{encyclical.subtitle}</p>
        <ChevronRight className="absolute right-4 bottom-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" size={20} />
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-center gap-2 text-stone-500 text-xs mb-3">
          <Calendar size={13} />
          <span>{encyclical.date}</span>
        </div>
        <p className="text-stone-600 text-sm leading-relaxed line-clamp-3">
          {encyclical.description}
        </p>
        <div className="flex items-center gap-2 mt-4 text-xs text-amber-700 font-medium">
          <BookOpen size={13} />
          <span>{encyclical.chapters.length} capítulos</span>
        </div>
      </div>
    </Link>
  );
}
