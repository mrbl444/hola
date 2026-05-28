import { encyclicals } from '@/data/encyclicals';
import EncyclicalCard from '@/components/EncyclicalCard';
import { BookOpen } from 'lucide-react';

export default function Home() {
  const encyclicas = encyclicals.filter((e) => e.type === 'Encíclica');
  const exhortaciones = encyclicals.filter((e) => e.type === 'Exhortación Apostólica');
  const declaraciones = encyclicals.filter((e) => e.type === 'Declaración');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-red-900 via-red-800 to-red-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 px-4 py-1.5 rounded-full text-sm mb-6">
            <BookOpen size={14} /> Magisterio Pontificio
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-serif mb-4 leading-tight">
            Encíclicas del Papa Francisco
          </h1>
          <p className="text-red-200 text-lg max-w-2xl mx-auto leading-relaxed">
            Documentos pontificios publicados en{' '}
            <a href="https://www.vatican.va" target="_blank" rel="noopener noreferrer" className="underline text-amber-300 hover:text-amber-200">
              vatican.va
            </a>
            {' '}— con resúmenes, descarga en PDF y ebook, marcado de textos y compartir en redes sociales.
          </p>
          <div className="flex justify-center gap-8 mt-10 text-center">
            <div>
              <div className="text-3xl font-bold text-amber-300">{encyclicals.length}</div>
              <div className="text-sm text-red-200 mt-1">Documentos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-300">{encyclicas.length}</div>
              <div className="text-sm text-red-200 mt-1">Encíclicas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-300">{exhortaciones.length}</div>
              <div className="text-sm text-red-200 mt-1">Exhortaciones</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* Encíclicas */}
        <section>
          <h2 className="text-2xl font-bold font-serif text-red-900 mb-2">Encíclicas</h2>
          <p className="text-stone-500 text-sm mb-6">Los documentos más solemnes del Magisterio pontificio.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {encyclicas.map((e) => <EncyclicalCard key={e.slug} encyclical={e} />)}
          </div>
        </section>

        {/* Exhortaciones */}
        <section>
          <h2 className="text-2xl font-bold font-serif text-red-900 mb-2">Exhortaciones Apostólicas</h2>
          <p className="text-stone-500 text-sm mb-6">Documentos pastorales que impulsan la vida y misión de la Iglesia.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exhortaciones.map((e) => <EncyclicalCard key={e.slug} encyclical={e} />)}
          </div>
        </section>

        {/* Declaraciones */}
        {declaraciones.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold font-serif text-red-900 mb-2">Declaraciones</h2>
            <p className="text-stone-500 text-sm mb-6">Pronunciamientos doctrinales sobre temas específicos.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {declaraciones.map((e) => <EncyclicalCard key={e.slug} encyclical={e} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
