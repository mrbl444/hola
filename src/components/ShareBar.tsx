'use client';

import { useState } from 'react';
import { Share2, MessageCircle, Copy, Check } from 'lucide-react';
import { shareOnTwitter, shareOnFacebook, shareOnWhatsApp, copyToClipboard } from '@/lib/share';

interface Props {
  selectedText: string;
  pageUrl: string;
  encyclicalTitle: string;
}

export default function ShareBar({ selectedText, pageUrl, encyclicalTitle }: Props) {
  const [copied, setCopied] = useState(false);

  const textToShare = selectedText || encyclicalTitle;

  const handleCopy = async () => {
    await copyToClipboard(selectedText ? `"${selectedText}" — ${pageUrl}` : pageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-stone-500 mr-1">
        {selectedText ? 'Compartir selección:' : 'Compartir:'}
      </span>

      <button
        onClick={() => shareOnTwitter(textToShare, pageUrl)}
        title="Compartir en X / Twitter"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black text-white text-xs font-medium hover:bg-neutral-800 transition-colors"
      >
        <Share2 size={12} /> X / Twitter
      </button>

      <button
        onClick={() => shareOnFacebook(pageUrl)}
        title="Compartir en Facebook"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
      >
        <Share2 size={12} /> Facebook
      </button>

      <button
        onClick={() => shareOnWhatsApp(textToShare, pageUrl)}
        title="Compartir en WhatsApp"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500 text-white text-xs font-medium hover:bg-green-600 transition-colors"
      >
        <MessageCircle size={12} /> WhatsApp
      </button>

      <button
        onClick={handleCopy}
        title="Copiar enlace"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-200 text-stone-700 text-xs font-medium hover:bg-stone-300 transition-colors"
      >
        {copied ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
        {copied ? '¡Copiado!' : 'Copiar'}
      </button>
    </div>
  );
}
