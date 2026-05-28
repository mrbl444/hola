import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Encíclicas del Papa Francisco',
  description: 'Documentos pontificios del Papa Francisco publicados en vatican.va — resúmenes, descarga en PDF y ebook, marcado de textos y compartir en redes sociales.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#faf8f5] text-stone-800 antialiased">
        {/* Header */}
        <header className="bg-gradient-to-r from-red-900 to-red-800 shadow-lg sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
            <a href="/" className="flex items-center gap-3 text-white hover:text-amber-300 transition-colors">
              <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-red-900 font-bold text-sm flex-shrink-0">
                ✟
              </div>
              <div className="leading-tight">
                <div className="font-bold text-sm sm:text-base tracking-wide">Encíclicas</div>
                <div className="text-[10px] text-red-200 hidden sm:block">Papa Francisco · vatican.va</div>
              </div>
            </a>
          </div>
        </header>

        {/* Main */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="mt-20 bg-stone-800 text-stone-300 py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-sm space-y-2">
            <p className="font-semibold text-amber-400">Encíclicas del Papa Francisco</p>
            <p>Documentos pontificios publicados en{' '}
              <a href="https://www.vatican.va" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                vatican.va
              </a>
            </p>
            <p className="text-xs text-stone-500 mt-2">
              Esta aplicación es un recurso de estudio y difusión. Los textos pertenecen a la Santa Sede.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
