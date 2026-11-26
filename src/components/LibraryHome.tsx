import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { ChapterData, SectionId } from '../types/mathBook';
import { TOME_1_CHAPTERS, TOME_2_CHAPTERS } from '../data/booksIndex';
import { InlineMath } from './MathRenderer';

interface LibraryHomeProps {
  masteredChapters: string[];
  onOpenBook: (section: SectionId, chapterId?: string | 'toc' | 'foundations') => void;
  onNavigateView: (view: 'programme' | 'banque' | 'examens' | 'outils') => void;
}

const COVER_MATH = '/src/assets/images/cover_tome_math_1795711567129.jpg';
const COVER_SCIENCES = '/src/assets/images/cover_tome_sciences_1795711567503.jpg';

export const LibraryHome: React.FC<LibraryHomeProps> = ({
  masteredChapters,
  onOpenBook,
  onNavigateView,
}) => {
  const [mathImgError, setMathImgError] = useState(false);
  const [scImgError, setScImgError] = useState(false);

  const mathMastered = TOME_1_CHAPTERS.filter((c) => masteredChapters.includes(c.id)).length;
  const scMastered = TOME_2_CHAPTERS.filter((c) => masteredChapters.includes(c.id)).length;

  const renderChapterPreviewList = (chapters: ChapterData[], section: SectionId) => (
    <div className="divide-y divide-stone-200 border-t border-stone-200 mt-5">
      {chapters.slice(0, 6).map((ch) => {
        const done = masteredChapters.includes(ch.id);
        return (
          <button
            key={ch.id}
            onClick={() => onOpenBook(section, ch.id)}
            className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-stone-100/70 px-2 rounded transition-colors group"
          >
            <div className="min-w-0 flex items-baseline gap-2.5">
              <span className="font-mono text-xs text-stone-400 tabular-nums shrink-0">
                {String(ch.numero).padStart(2, '0')}.
              </span>
              <span className="text-sm font-medium text-stone-800 truncate group-hover:text-stone-950">
                <InlineMath content={ch.titre} />
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-xs text-stone-500">
              {ch.estSpecifiqueSectionMath && (
                <span className="text-[#1E3A8A] font-medium">Spéc. Math</span>
              )}
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#14532D]" />}
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Editorial Masthead */}
      <section className="border-b border-stone-200 pb-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            Programme officiel tunisien · 4ème année secondaire · Édition de référence
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900 leading-[1.12]">
            Collection complète de Mathématiques pour le Baccalauréat tunisien
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
            Deux ouvrages autonomes, rigoureux et exhaustifs — couvrant l’intégralité des programmes officiels du Centre National Pédagogique (CNP), les méthodes des Lycées Pilotes et les annales corrigées des épreuves nationales.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onOpenBook('math', 'toc')}
              className="px-5 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#172D6B] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              Ouvrir le Tome 1 (Mathématiques)
            </button>
            <button
              onClick={() => onOpenBook('sciences', 'toc')}
              className="px-5 py-2.5 bg-[#14532D] text-white text-sm font-medium rounded-lg hover:bg-[#0F3F22] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              Ouvrir le Tome 2 (Sciences Exp.)
            </button>
            <button
              onClick={() => onNavigateView('programme')}
              className="px-4 py-2.5 border border-stone-300 bg-white text-stone-800 text-sm font-medium rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
            >
              Matrice des programmes
            </button>
          </div>
        </div>
      </section>

      {/* Two Volumes Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* TOME 1 */}
        <article className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
              <div className="sm:col-span-5">
                <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-stone-200 bg-[#F3EFE6] relative">
                  {!mathImgError ? (
                    <img
                      src={COVER_MATH}
                      alt="Couverture du Tome 1 Mathématiques — Section Mathématiques"
                      referrerPolicy="no-referrer"
                      onError={() => setMathImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E6E0D3]">
                      <span className="font-serif text-2xl font-bold text-[#1E3A8A]">TOME I</span>
                      <span className="text-xs text-stone-600 mt-1">Section Mathématiques</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="text-xs text-stone-500 font-medium">
                    Tome 1 <span aria-hidden="true">·</span> 14 Chapitres <span aria-hidden="true">·</span> Coeff. 4 (4h)
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-stone-900 leading-tight">
                    Mathématiques : Section Mathématiques
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Cours complet incluant les chapitres spécifiques : Isométries, Déplacements &amp; Similitudes, Arithmétique dans ℤ (Bézout, Gauss, Fermat), Coniques, Rolle/TAF, Suites adjacentes et Probabilités continues.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-stone-600">
                    <span>Progression chapitres</span>
                    <span>{mathMastered} / {TOME_1_CHAPTERS.length} maîtrisés</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1E3A8A] transition-all"
                      style={{ width: `${(mathMastered / TOME_1_CHAPTERS.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {renderChapterPreviewList(TOME_1_CHAPTERS, 'math')}
          </div>

          <div className="pt-6 mt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onOpenBook('math', 'foundations')}
              className="text-sm font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4"
            >
              Partie I : Fondements &amp; Logique
            </button>
            <button
              onClick={() => onOpenBook('math', 'toc')}
              className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#172D6B] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              Table des matières complète
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* TOME 2 */}
        <article className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
              <div className="sm:col-span-5">
                <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-stone-200 bg-[#F3EFE6] relative">
                  {!scImgError ? (
                    <img
                      src={COVER_SCIENCES}
                      alt="Couverture du Tome 2 Mathématiques — Section Sciences Expérimentales"
                      referrerPolicy="no-referrer"
                      onError={() => setScImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E3E7DF]">
                      <span className="font-serif text-2xl font-bold text-[#14532D]">TOME II</span>
                      <span className="text-xs text-stone-600 mt-1">Sciences Expérimentales</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="text-xs text-stone-500 font-medium">
                    Tome 2 <span aria-hidden="true">·</span> 10 Chapitres <span aria-hidden="true">·</span> Coeff. 3 (3h)
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-stone-900 leading-tight">
                    Mathématiques : Sciences Expérimentales
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Ouvrage dédié conforme au programme officiel Sc. Exp. : Analyse approfondie (ln, exp, intégrales, suites), Complexes appliqués, Géométrie dans l’espace, Probabilités et Statistique à deux variables (ajustements linéaires et logarithmiques).
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-stone-600">
                    <span>Progression chapitres</span>
                    <span>{scMastered} / {TOME_2_CHAPTERS.length} maîtrisés</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#14532D] transition-all"
                      style={{ width: `${(scMastered / TOME_2_CHAPTERS.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {renderChapterPreviewList(TOME_2_CHAPTERS, 'sciences')}
          </div>

          <div className="pt-6 mt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onOpenBook('sciences', 'foundations')}
              className="text-sm font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4"
            >
              Partie I : Fondements &amp; Calcul
            </button>
            <button
              onClick={() => onOpenBook('sciences', 'toc')}
              className="px-4 py-2 bg-[#14532D] text-white text-sm font-medium rounded-lg hover:bg-[#0F3F22] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              Table des matières complète
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* Editorial KPI / Architecture Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-stone-200 pt-10">
        <button
          onClick={() => onNavigateView('programme')}
          className="text-left bg-white border border-stone-200 rounded-lg p-5 hover:border-stone-400 transition-colors"
        >
          <p className="text-xs text-stone-500 font-medium">Cartographie officielle</p>
          <p className="font-serif text-2xl font-semibold text-stone-900 mt-1 tabular-nums">
            24 Chapitres complets
          </p>
          <p className="text-xs text-stone-600 mt-2">
            Matrice comparative Mathématiques vs Sciences Expérimentales et analyse des annales.
          </p>
        </button>

        <button
          onClick={() => onNavigateView('banque')}
          className="text-left bg-white border border-stone-200 rounded-lg p-5 hover:border-stone-400 transition-colors"
        >
          <p className="text-xs text-stone-500 font-medium">Entraînement gradué</p>
          <p className="font-serif text-2xl font-semibold text-stone-900 mt-1 tabular-nums">
            5 Niveaux + Lycée Pilote
          </p>
          <p className="text-xs text-stone-600 mt-2">
            Banque filtrable par chapitre, compétence, type de raisonnement et difficulté.
          </p>
        </button>

        <button
          onClick={() => onNavigateView('examens')}
          className="text-left bg-white border border-stone-200 rounded-lg p-5 hover:border-stone-400 transition-colors"
        >
          <p className="text-xs text-stone-500 font-medium">Simulation d’épreuve</p>
          <p className="font-serif text-2xl font-semibold text-stone-900 mt-1 tabular-nums">
            4 Examens blancs (/20)
          </p>
          <p className="text-xs text-stone-600 mt-2">
            Barèmes détaillés, indications, corrigés intégraux et analyse pédagogique.
          </p>
        </button>

        <button
          onClick={() => onNavigateView('outils')}
          className="text-left bg-white border border-stone-200 rounded-lg p-5 hover:border-stone-400 transition-colors"
        >
          <p className="text-xs text-stone-500 font-medium">Outils &amp; Références</p>
          <p className="font-serif text-2xl font-semibold text-stone-900 mt-1">
            Fiches, Formulaire &amp; Sources
          </p>
          <p className="text-xs text-stone-600 mt-2">
            Erreurs classiques, guide de rédaction officielle et bibliographie vérifiable.
          </p>
        </button>
      </section>
    </div>
  );
};
