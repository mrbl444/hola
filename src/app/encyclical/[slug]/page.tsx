import { notFound } from 'next/navigation';
import { getEncyclical, encyclicals } from '@/data/encyclicals';
import TextViewer from '@/components/TextViewer';
import DownloadButtons from './DownloadButtons';
import SummaryButton from './SummaryButton';
import { ArrowLeft, ExternalLink, Calendar } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return encyclicals.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const enc = getEncyclical(params.slug);
  if (!enc) return {};
  return {
    title: `${enc.title} — ${enc.subtitle} | Papa Francisco`,
    description: enc.summary.short,
  };
}

export default function EncyclicalPage({ params }: Props) {
  const enc = getEncyclical(params.slug);
  if (!enc) notFound();

  const pageUrl = `https://vaticano-enciclicas.vercel.app/encyclical/${enc.slug}`;

  return (
    <>
      {/* Document header */}
      <div className={`bg-gradient-to-br ${enc.color} text-white`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <Link href="/" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} /> Todos los documentos
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block text-xs font-semibold bg-white/20 text-white px-3 py-1 rounded-full">
              {enc.type}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-amber-300 mb-2">
            {enc.title}
          </h1>
          <p className="text-white/90 italic text-xl mb-4">{enc.subtitle}</p>
          <div className="flex items-center gap-2 text-white/70 text-sm mb-6">
            <Calendar size={13} />
            <span>{enc.date}</span>
          </div>
          <p className="text-white/80 max-w-2xl leading-relaxed text-sm">{enc.description}</p>
        </div>
      </div>

      {/* Action bar */}
      <div className="sticky top-[56px] z-20 bg-white/90 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
          <SummaryButton summary={enc.summary} />
          <DownloadButtons encyclical={enc} />
          <a
            href={enc.vatikanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1.5 text-xs text-stone-500 hover:text-red-700 transition-colors"
          >
            <ExternalLink size={12} /> Texto oficial en vatican.va
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <TextViewer chapters={enc.chapters} slug={enc.slug} pageUrl={pageUrl} />
      </div>
    </>
  );
}
