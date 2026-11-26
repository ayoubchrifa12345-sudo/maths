import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Circle, Eye, EyeOff } from 'lucide-react';
import { ChapterData, ExerciseItem, SectionId } from '../types/mathBook';
import { getChaptersBySection } from '../data/booksIndex';
import { FONDEMENTS_PAR_SECTION } from '../data/sourcesAndCurriculum';
import { InlineMath, MathRenderer } from './MathRenderer';
import { InteractiveDiagram } from './InteractiveDiagrams';

interface BookReaderProps {
  section: SectionId;
  activeChapterId: string | 'toc' | 'foundations';
  masteredChapters: string[];
  solvedExercises: string[];
  onSwitchSection: (section: SectionId) => void;
  onSelectTarget: (target: string | 'toc' | 'foundations') => void;
  onToggleChapterMastered: (chapterId: string) => void;
  onToggleExerciseSolved: (exId: string) => void;
}

export const BookReader: React.FC<BookReaderProps> = ({
  section,
  activeChapterId,
  masteredChapters,
  solvedExercises,
  onSwitchSection,
  onSelectTarget,
  onToggleChapterMastered,
  onToggleExerciseSolved,
}) => {
  const chapters = getChaptersBySection(section);
  const foundations = FONDEMENTS_PAR_SECTION[section];
  const activeChapter: ChapterData | undefined = chapters.find((c) => c.id === activeChapterId);

  const [openCorrections, setOpenCorrections] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openVerif, setOpenVerif] = useState<Record<string, boolean>>({});
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');

  const toggleCorrection = (id: string) =>
    setOpenCorrections((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleHint = (id: string) =>
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleVerif = (id: string) =>
    setOpenVerif((prev) => ({ ...prev, [id]: !prev[id] }));

  const accentBg = section === 'math' ? 'bg-[#1E3A8A]' : 'bg-[#14532D]';
  const accentText = section === 'math' ? 'text-[#1E3A8A]' : 'text-[#14532D]';

  const renderExerciseCard = (ex: ExerciseItem, isPilote = false) => {
    const isSolved = solvedExercises.includes(ex.id);
    const showHint = !!openHints[ex.id];
    const showCorr = !!openCorrections[ex.id];

    return (
      <div key={ex.id} className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs text-stone-500 font-medium">
              Niveau {ex.niveau} / 5 <span aria-hidden="true">·</span> {ex.formatExamen}{' '}
              <span aria-hidden="true">·</span> {ex.typeRaisonnement}
              {isPilote && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="text-[#9A3412] font-semibold">Lycée Pilote</span>
                </>
              )}
            </div>
            <h4 className="font-serif text-xl font-semibold text-stone-900">
              <InlineMath content={ex.titre} />
            </h4>
          </div>

          <button
            onClick={() => onToggleExerciseSolved(ex.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              isSolved
                ? 'bg-[#14532D]/10 border-[#14532D]/30 text-[#14532D]'
                : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
            }`}
          >
            {isSolved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            {isSolved ? 'Maîtrisé' : 'Marquer fait'}
          </button>
        </div>

        <div className="text-xs text-stone-500">
          Compétences évaluées : <InlineMath content={ex.competences.join(' · ')} />
        </div>

        <div className="pt-2 border-t border-stone-100">
          <MathRenderer content={ex.enonce} className="text-[15px]" />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {ex.indications && (
            <button
              onClick={() => toggleHint(ex.id)}
              className="px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-50 transition-colors"
            >
              {showHint ? 'Masquer l’indication' : 'Voir une indication'}
            </button>
          )}
          <button
            onClick={() => toggleCorrection(ex.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
              showCorr
                ? 'bg-stone-800 text-white'
                : 'bg-[#F3EFE6] text-stone-800 hover:bg-[#E7E0D3]'
            }`}
          >
            {showCorr ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showCorr ? 'Masquer la correction' : 'Correction intégrale'}
          </button>
        </div>

        {showHint && ex.indications && (
          <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-3.5 text-sm">
            <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1">Indication</p>
            <MathRenderer content={ex.indications} className="text-sm" />
          </div>
        )}

        {showCorr && (
          <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 space-y-3">
            <p className="text-xs uppercase tracking-wider text-[#14532D] font-semibold">
              Correction détaillée et justifiée
            </p>
            <MathRenderer content={ex.correction} className="text-sm" />
            {ex.methodeAlternative && (
              <div className="pt-2 border-t border-stone-200">
                <p className="text-xs font-semibold text-stone-700 mb-1">Méthode alternative</p>
                <MathRenderer content={ex.methodeAlternative} className="text-sm" />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Volume Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            {section === 'math'
              ? 'Tome 1 · Section Mathématiques (4ème année)'
              : 'Tome 2 · Section Sciences Expérimentales (4ème année)'}
          </p>
          <h1 className="font-serif text-3xl font-semibold text-stone-900 mt-0.5">
            {activeChapter ? (
              <>
                Chapitre {activeChapter.numero} — <InlineMath content={activeChapter.titre} />
              </>
            ) : activeChapterId === 'foundations' ? (
              'Partie I — Fondements, Logique et Prérequis'
            ) : (
              'Table des Matières & Présentation de l’Ouvrage'
            )}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200">
          <button
            onClick={() => onSwitchSection('math')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              section === 'math' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Tome 1 : Mathématiques
          </button>
          <button
            onClick={() => onSwitchSection('sciences')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              section === 'sciences' ? 'bg-white text-[#14532D] shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Tome 2 : Sciences Exp.
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Left Navigation Rail */}
        <aside className="lg:col-span-3 space-y-6 no-print">
          <div className="bg-white border border-stone-200 rounded-lg p-4 space-y-1 sticky top-20 max-h-[80vh] overflow-y-auto">
            <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold px-2 pb-2">
              Sommaire du tome
            </p>
            <button
              onClick={() => onSelectTarget('toc')}
              className={`w-full text-left px-2.5 py-2 text-xs font-medium rounded transition-colors ${
                activeChapterId === 'toc' ? `${accentBg} text-white` : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Couverture &amp; Table des matières
            </button>
            <button
              onClick={() => onSelectTarget('foundations')}
              className={`w-full text-left px-2.5 py-2 text-xs font-medium rounded transition-colors ${
                activeChapterId === 'foundations' ? `${accentBg} text-white` : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Partie I — Fondements &amp; Logique
            </button>

            <div className="pt-2 mt-2 border-t border-stone-200 space-y-0.5">
              <p className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold px-2 py-1">
                Partie II — Chapitres
              </p>
              {chapters.map((ch) => {
                const isActive = activeChapterId === ch.id;
                const done = masteredChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    onClick={() => onSelectTarget(ch.id)}
                    className={`w-full text-left px-2.5 py-2 rounded text-xs transition-colors flex items-start justify-between gap-2 ${
                      isActive ? `${accentBg} text-white font-medium` : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span className="leading-snug">
                      <span className="font-mono opacity-75 mr-1.5 tabular-nums">
                        {String(ch.numero).padStart(2, '0')}.
                      </span>
                      <InlineMath content={ch.titre} />
                    </span>
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isActive ? 'text-white' : 'text-[#14532D]'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Reading Canvas */}
        <div className="lg:col-span-9 space-y-8 min-w-0">
          {/* VIEW 1: TABLE OF CONTENTS */}
          {activeChapterId === 'toc' && (
            <div className="space-y-8">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
                <p className="text-xs uppercase tracking-widest text-stone-500">
                  Page éditoriale de l’ouvrage
                </p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900">
                  {section === 'math'
                    ? 'TOME 1 : MATHÉMATIQUES — SECTION MATHÉMATIQUES'
                    : 'TOME 2 : MATHÉMATIQUES — SECTION SCIENCES EXPÉRIMENTALES'}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                  {section === 'math'
                    ? 'Manuel intégral conçu pour les élèves de 4ème année Mathématiques et des Lycées Pilotes. Chaque chapitre comprend 9 rubriques obligatoires : Introduction, Cours théorique complet avec démonstrations exigibles, Compréhension intuitive et contre-exemples, Méthodes, Exemples corrigés progressifs, Banque graduée en 5 niveaux, Problèmes approfondis, Section « Approfondissement — Niveau Lycée Pilote » et Synthèse.'
                    : 'Manuel intégral conçu pour les élèves de 4ème année Sciences Expérimentales. Conforme au programme officiel tunisien (Tomes 1 & 2 du CNP), il met l’accent sur la maîtrise des études de fonctions, des équations différentielles, des complexes, de la géométrie dans l’espace, des probabilités et de la statistique à deux variables.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => onSelectTarget('foundations')}
                    className={`px-4 py-2 text-xs font-medium text-white rounded-lg ${accentBg} transition-opacity hover:opacity-90`}
                  >
                    Commencer par la Partie I : Fondements
                  </button>
                  <button
                    onClick={() => onSelectTarget(chapters[0].id)}
                    className="px-4 py-2 text-xs font-medium border border-stone-300 rounded-lg text-stone-800 hover:bg-stone-50"
                  >
                    Accéder au Chapitre 1
                  </button>
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-stone-200 bg-[#FBF9F5]">
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">
                    Table des matières détaillée ({chapters.length} chapitres)
                  </h3>
                </div>
                <div className="divide-y divide-stone-200">
                  {chapters.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => onSelectTarget(ch.id)}
                      className="w-full text-left px-6 py-4 hover:bg-[#FBF9F5] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                    >
                      <div className="space-y-1">
                        <div className="text-xs text-stone-500">
                          Chapitre {ch.numero} <span aria-hidden="true">·</span> {ch.trimestre}{' '}
                          <span aria-hidden="true">·</span> {ch.domaine}
                          {ch.estSpecifiqueSectionMath && (
                            <>
                              {' '}
                              <span aria-hidden="true">·</span>{' '}
                              <span className="text-[#1E3A8A] font-semibold">Spécifique Section Mathématiques</span>
                            </>
                          )}
                        </div>
                        <p className="font-serif text-xl font-semibold text-stone-900 group-hover:underline underline-offset-4">
                          <InlineMath content={ch.titre} />
                        </p>
                        <p className="text-sm text-stone-600"><InlineMath content={ch.sousTitre} /></p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-stone-400 shrink-0 group-hover:text-stone-900" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: PARTIE I - FONDEMENTS */}
          {activeChapterId === 'foundations' && (
            <div className="space-y-6">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-2">
                <p className="text-xs uppercase tracking-widest text-stone-500">Partie I de l’ouvrage</p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900">
                  Fondements, Logique et Prérequis
                </h2>
                <p className="text-sm text-stone-600 max-w-2xl">
                  Maîtriser les modes de raisonnement, les notations officielles, les transformations trigonométriques et algébriques ainsi que la méthodologie de rédaction attendue par les correcteurs du Baccalauréat.
                </p>
              </div>

              {foundations.map((mod) => (
                <article key={mod.id} className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="text-xs text-stone-500 font-medium">{mod.categorie}</p>
                    <h3 className="font-serif text-2xl font-semibold text-stone-900 mt-1">
                      <InlineMath content={mod.titre} />
                    </h3>
                  </div>
                  <MathRenderer content={mod.contenu} className="text-[15px]" />
                  <div className="space-y-4 pt-3 border-t border-stone-200">
                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
                      Exemples résolus et commentés
                    </p>
                    {mod.exemples.map((ex, idx) => (
                      <div key={idx} className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-2">
                        <p className="text-sm font-semibold text-stone-900">
                          <InlineMath content={ex.titre} />
                        </p>
                        <MathRenderer content={ex.enonce} className="text-sm text-stone-800" />
                        <div className="pt-2 border-t border-stone-200">
                          <MathRenderer content={ex.solution} className="text-sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* VIEW 3: CHAPTER READER (ALL 9 MANDATORY SECTIONS + LYCEE PILOTE) */}
          {activeChapter && (
            <div className="space-y-10">
              {/* Chapter Header + Section Jump Bar */}
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-stone-500 font-medium">
                    Chapitre {activeChapter.numero} <span aria-hidden="true">·</span> {activeChapter.trimestre}{' '}
                    <span aria-hidden="true">·</span> {activeChapter.domaine}
                    {activeChapter.estSpecifiqueSectionMath && (
                      <>
                        {' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="text-[#1E3A8A] font-semibold">Spécifique Section Mathématiques</span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => onToggleChapterMastered(activeChapter.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 ${
                      masteredChapters.includes(activeChapter.id)
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {masteredChapters.includes(activeChapter.id) ? 'Chapitre maîtrisé' : 'Marquer comme maîtrisé'}
                  </button>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 leading-tight">
                  <InlineMath content={activeChapter.titre} />
                </h2>
                <p className="text-base text-stone-600"><InlineMath content={activeChapter.sousTitre} /></p>

                {activeChapter.differenceProgramme && (
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-3.5 text-xs text-stone-700">
                    <span className="font-semibold text-stone-900">Spécificité programme : </span>
                    <InlineMath content={activeChapter.differenceProgramme} />
                  </div>
                )}

                {/* Quick Jump Anchors */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100 text-xs no-print">
                  {[
                    ['sec-1', '1. Introduction'],
                    ['sec-2', '2. Cours complet'],
                    ['sec-3', '3. Intuition'],
                    ['sec-4', '4. Méthodes'],
                    ['sec-5', '5. Exemples'],
                    ['sec-6', '6. Exercices (1–5)'],
                    ['sec-7', '7. Problèmes'],
                    ['sec-8', '8. Lycée Pilote'],
                    ['sec-9', '9. Synthèse'],
                  ].map(([href, label]) => (
                    <a
                      key={href}
                      href={`#${href}`}
                      className="px-2.5 py-1 rounded bg-[#F3EFE6] text-stone-700 hover:text-stone-950 hover:bg-[#E8E1D3] transition-colors"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* 1. INTRODUCTION */}
              <section id="sec-1" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-5">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  1. Introduction du chapitre
                </h3>
                <div className="space-y-3 text-sm text-stone-700">
                  <MathRenderer content={activeChapter.introduction.presentation} />
                  <p className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4">
                    <strong className="text-stone-900">Enjeu au Baccalauréat : </strong>
                    <InlineMath content={activeChapter.introduction.importance} />
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">Objectifs</p>
                    <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-4">
                      {activeChapter.introduction.objectifs.map((o, i) => (
                        <li key={i}><MathRenderer content={o} className="text-sm" /></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">Compétences clés</p>
                    <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-4">
                      {activeChapter.introduction.competences.map((c, i) => (
                        <li key={i}><MathRenderer content={c} className="text-sm" /></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">Prérequis</p>
                    <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-4">
                      {activeChapter.introduction.prerequis.map((p, i) => (
                        <li key={i}><MathRenderer content={p} className="text-sm" /></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* 2. COURS THÉORIQUE COMPLET */}
              <section id="sec-2" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  2. Cours théorique complet
                </h3>
                <div className="space-y-5">
                  {activeChapter.cours.map((item, idx) => (
                    <div key={idx} className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-5 space-y-2.5">
                      <div className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                        {item.type}
                      </div>
                      <h4 className={`font-serif text-xl font-semibold ${accentText}`}>
                        <InlineMath content={item.titre} />
                      </h4>
                      {item.hypotheses && (
                        <div className="text-xs text-stone-600 italic">
                          Hypothèses : <MathRenderer content={item.hypotheses} className="inline text-xs" />
                        </div>
                      )}
                      <MathRenderer content={item.enonce} className="text-[15px] text-stone-800" />
                      {item.signification && (
                        <div className="pt-2 border-t border-stone-200 text-sm text-stone-700">
                          <span className="font-semibold text-stone-900">Portée &amp; conditions : </span>
                          <MathRenderer content={item.signification} className="text-sm inline" />
                        </div>
                      )}
                      {item.demonstration && (
                        <div className="pt-2 border-t border-stone-200">
                          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                            Démonstration exigible
                          </p>
                          <MathRenderer content={item.demonstration} className="text-sm" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. COMPRÉHENSION INTUITIVE */}
              <section id="sec-3" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  3. Compréhension intuitive, graphique et contre-exemples
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1.5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Intuition simple</p>
                    <MathRenderer content={activeChapter.comprehensionIntuitive.explicationSimple} className="text-sm" />
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1.5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Point de vue rigoureux</p>
                    <MathRenderer content={activeChapter.comprehensionIntuitive.explicationRigoureuse} className="text-sm" />
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1.5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Lecture graphique</p>
                    <MathRenderer content={activeChapter.comprehensionIntuitive.interpretationGraphique} className="text-sm" />
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1.5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#9A3412]">Contre-exemple &amp; vigilance</p>
                    <MathRenderer content={activeChapter.comprehensionIntuitive.contreExemple} className="text-sm" />
                  </div>
                </div>
                <div className="border border-stone-200 rounded-lg p-4 bg-white">
                  <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-1">Exemple concret d’ancrage</p>
                  <MathRenderer content={activeChapter.comprehensionIntuitive.exempleConcret} className="text-sm" />
                </div>
                {activeChapter.comprehensionIntuitive.diagramId && (
                  <InteractiveDiagram diagramId={activeChapter.comprehensionIntuitive.diagramId} />
                )}
              </section>

              {/* 4. MÉTHODES ET TECHNIQUES */}
              <section id="sec-4" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  4. Méthodes et techniques de résolution
                </h3>
                <div className="space-y-6">
                  {activeChapter.methodes.map((m, idx) => (
                    <div key={idx} className="border border-stone-200 rounded-lg p-5 space-y-3 bg-[#FBF9F5]">
                      <h4 className="font-serif text-xl font-semibold text-stone-900">
                        <InlineMath content={m.titre} />
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-stone-700">
                        <div><strong>Quand l’utiliser :</strong> <MathRenderer content={m.quandUtiliser} className="text-xs inline" /></div>
                        <div><strong>Pourquoi elle marche :</strong> <MathRenderer content={m.pourquoiCaMarche} className="text-xs inline" /></div>
                        <div><strong>Signes de reconnaissance :</strong> <MathRenderer content={m.reconnaissance} className="text-xs inline" /></div>
                      </div>
                      <div className="pt-2 border-t border-stone-200">
                        <p className="text-xs font-semibold text-stone-700 mb-1.5">Étapes opératoires :</p>
                        <ol className="list-decimal pl-5 space-y-1 text-sm text-stone-700">
                          {m.etapes.map((e, eIdx) => (
                            <li key={eIdx}><MathRenderer content={e} className="text-sm" /></li>
                          ))}
                        </ol>
                      </div>
                      <div className="text-xs text-[#9A3412] pt-1">
                        <strong>Erreurs à éviter : </strong>
                        {m.erreursAEviter.map((err, i) => (
                          <span key={i}><MathRenderer content={err} className="text-xs inline" /> </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. EXEMPLES CORRIGÉS */}
              <section id="sec-5" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  5. Exemples corrigés progressifs
                </h3>
                <div className="space-y-5">
                  {activeChapter.exemplesCorriges.map((ex, idx) => (
                    <div key={idx} className="border border-stone-200 rounded-lg p-5 space-y-3">
                      <div className="text-xs text-stone-500 font-medium">Exemple {idx + 1} · {ex.categorie}</div>
                      <h4 className="font-serif text-xl font-semibold text-stone-900">
                        <InlineMath content={ex.titre} />
                      </h4>
                      <MathRenderer content={ex.enonce} className="text-[15px]" />
                      <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4">
                        <p className="text-xs uppercase tracking-wider text-[#14532D] font-semibold mb-1.5">Correction rédigée</p>
                        <MathRenderer content={ex.correction} className="text-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. EXERCICES D'APPLICATION (5 NIVEAUX) */}
              <section id="sec-6" className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-stone-900">
                      6. Exercices d’application gradués (Niveaux 1 à 5)
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      De la maîtrise des définitions (Niveau 1) aux problèmes de synthèse (Niveau 5).
                    </p>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200">
                    {(['all', 1, 2, 3, 4, 5] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setLevelFilter(lvl)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                          levelFilter === lvl ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {lvl === 'all' ? 'Tous' : `Niv. ${lvl}`}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {activeChapter.exercices
                    .filter((ex) => levelFilter === 'all' || ex.niveau === levelFilter)
                    .map((ex) => renderExerciseCard(ex, false))}
                </div>
              </section>

              {/* 7. PROBLÈMES APPROFONDIS */}
              <section id="sec-7" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  7. Problèmes approfondis de synthèse
                </h3>
                {activeChapter.problemesApprofondis.map((pb) => (
                  <div key={pb.id} className="space-y-4 border border-stone-200 rounded-lg p-5 bg-[#FBF9F5]">
                    <div>
                      <div className="text-xs text-stone-500">Compétences : <InlineMath content={pb.competences.join(' · ')} /></div>
                      <h4 className="font-serif text-xl font-semibold text-stone-900 mt-1">
                        <InlineMath content={pb.titre} />
                      </h4>
                    </div>
                    <MathRenderer content={pb.contexte} className="text-sm font-medium text-stone-800" />
                    <div className="space-y-3">
                      {pb.questions.map((q) => {
                        const qKey = `${pb.id}-${q.label}`;
                        const isOpen = !!openCorrections[qKey];
                        return (
                          <div key={qKey} className="bg-white border border-stone-200 rounded-md p-4 space-y-2">
                            <div className="flex items-start justify-between gap-3">
                              <div className="text-sm text-stone-800">
                                <span className="font-mono font-semibold mr-2">{q.label}.</span>
                                <MathRenderer content={q.enonce} className="inline text-sm" />
                              </div>
                              <button
                                onClick={() => toggleCorrection(qKey)}
                                className="px-2.5 py-1 text-xs font-medium bg-[#F3EFE6] rounded text-stone-800 hover:bg-[#E7E0D3] shrink-0"
                              >
                                {isOpen ? 'Masquer' : 'Corrigé'}
                              </button>
                            </div>
                            {isOpen && (
                              <div className="pt-2 border-t border-stone-200">
                                <MathRenderer content={q.correction} className="text-sm" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </section>

              {/* 8. APPROFONDISSEMENT — NIVEAU LYCÉE PILOTE */}
              <section id="sec-8" className="bg-[#FAF6F0] border border-[#D6CEBE] rounded-xl p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#D6CEBE] pb-3">
                  <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                    Parcours d’excellence · Épreuves des Lycées Pilotes tunisiens
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                    8. APPROFONDISSEMENT — NIVEAU LYCÉE PILOTE
                  </h3>
                </div>
                <div className="text-sm text-stone-700 leading-relaxed">
                  <InlineMath content={activeChapter.lyceePilote.presentation} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-stone-600 mb-2">
                    Techniques avancées mobilisées
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-stone-800">
                    {activeChapter.lyceePilote.techniquesAvancees.map((t, idx) => (
                      <li key={idx}><MathRenderer content={t} className="text-sm" /></li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {activeChapter.lyceePilote.exercices.map((ex) => renderExerciseCard(ex, true))}
                </div>

                {/* Problème transversal Lycée Pilote */}
                <div className="bg-white border border-[#D6CEBE] rounded-lg p-5 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#9A3412] font-semibold">
                      Problème transversal — Niveau Lycée Pilote
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-stone-900 mt-1">
                      <InlineMath content={activeChapter.lyceePilote.problemeTransversal.titre} />
                    </h4>
                  </div>
                  <MathRenderer content={activeChapter.lyceePilote.problemeTransversal.contexte} className="text-sm" />
                  <div className="space-y-3">
                    {activeChapter.lyceePilote.problemeTransversal.questions.map((q) => {
                      const key = `lp-${activeChapter.id}-${q.label}`;
                      const isOpen = !!openCorrections[key];
                      return (
                        <div key={key} className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-2">
                          <div className="flex items-start justify-between gap-3">
                            <div className="text-sm">
                              <span className="font-mono font-semibold mr-2">{q.label}.</span>
                              <MathRenderer content={q.enonce} className="inline text-sm" />
                            </div>
                            <button
                              onClick={() => toggleCorrection(key)}
                              className="px-2.5 py-1 text-xs font-medium bg-white border border-stone-300 rounded text-stone-800 hover:bg-stone-50 shrink-0"
                            >
                              {isOpen ? 'Masquer' : 'Solution'}
                            </button>
                          </div>
                          {isOpen && (
                            <div className="pt-2 border-t border-stone-200">
                              <MathRenderer content={q.correction} className="text-sm" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* 9. SYNTHÈSE DE LA LEÇON */}
              <section id="sec-9" className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-stone-900 border-b border-stone-200 pb-2">
                  9. Synthèse et auto-vérification du chapitre
                </h3>
                <MathRenderer content={activeChapter.synthese.resume} className="text-[15px]" />

                {/* Formules essentielles */}
                <div className="overflow-x-auto border border-stone-200 rounded-lg">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FBF9F5] border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                      <tr>
                        <th className="px-4 py-2.5">Formule / Propriété</th>
                        <th className="px-4 py-2.5">Expression</th>
                        <th className="px-4 py-2.5">Conditions d’application</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {activeChapter.synthese.formulesEssentielles.map((f, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-medium text-stone-900">
                            <InlineMath content={f.nom} />
                          </td>
                          <td className="px-4 py-2.5"><MathRenderer content={`$${f.formule}$`} className="text-sm" /></td>
                          <td className="px-4 py-2.5 text-stone-600"><MathRenderer content={`$${f.condition}$`} className="text-xs" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4">
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-2">
                      Théorèmes &amp; méthodes à retenir
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                      {activeChapter.synthese.theoremesAConnaitre.map((t, i) => <li key={i}><MathRenderer content={t} className="text-sm" /></li>)}
                      {activeChapter.synthese.methodesARetenir.map((m, i) => <li key={`m-${i}`}><MathRenderer content={m} className="text-sm" /></li>)}
                    </ul>
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#9A3412] mb-2">
                      Pièges classiques &amp; checklist
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                      {activeChapter.synthese.piegesClassiques.map((p, i) => <li key={i}><MathRenderer content={p} className="text-sm" /></li>)}
                      {activeChapter.synthese.competencesChecklist.map((c, i) => <li key={`c-${i}`}><MathRenderer content={c} className="text-sm" /></li>)}
                    </ul>
                  </div>
                </div>

                {/* Exercices flash de vérification */}
                <div className="space-y-2.5">
                  <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                    Questions rapides de vérification
                  </p>
                  {activeChapter.synthese.exercicesVerification.map((v, idx) => {
                    const vKey = `${activeChapter.id}-v-${idx}`;
                    const open = !!openVerif[vKey];
                    return (
                      <div key={vKey} className="border border-stone-200 rounded-lg p-3.5 bg-[#FBF9F5]">
                        <div className="flex items-center justify-between gap-3">
                          <MathRenderer content={v.question} className="text-sm font-medium text-stone-900" />
                          <button
                            onClick={() => toggleVerif(vKey)}
                            className="px-2.5 py-1 text-xs font-medium bg-white border border-stone-300 rounded hover:bg-stone-50 shrink-0 inline-flex items-center gap-1"
                          >
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                            Réponse
                          </button>
                        </div>
                        {open && (
                          <div className="mt-2 pt-2 border-t border-stone-200">
                            <MathRenderer content={v.reponse} className="text-sm text-[#14532D]" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
