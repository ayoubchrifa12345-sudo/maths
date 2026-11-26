import React, { useState } from 'react';
import { CURRICULUM_MATRIX, BAC_ANALYSIS } from '../data/sourcesAndCurriculum';
import { TOME_1_CHAPTERS, TOME_2_CHAPTERS } from '../data/booksIndex';
import { SectionId } from '../types/mathBook';
import { InlineMath } from './MathRenderer';

interface CurriculumAndAnalysisViewProps {
  onOpenChapter: (section: SectionId, chapterId: string) => void;
}

type StatusFilter = 'Tous' | 'Commun' | 'Spécifique Bac Math' | 'Adapté Sc. Exp';
type DomainFilter = 'Tous' | 'Analyse' | 'Algèbre & Arithmétique' | 'Géométrie' | 'Probabilités & Statistique';

export const CurriculumAndAnalysisView: React.FC<CurriculumAndAnalysisViewProps> = ({
  onOpenChapter,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Tous');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('Tous');

  const filteredMatrix = CURRICULUM_MATRIX.filter((row) => {
    const matchStatus = statusFilter === 'Tous' || row.statut === statusFilter;
    const matchDomain = domainFilter === 'Tous' || row.domaine === domainFilter;
    return matchStatus && matchDomain;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <section className="border-b border-stone-200 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Cartographie officielle · Programmes du Ministère de l’Éducation tunisien
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
          Matrice comparative des programmes et analyse des épreuves
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">
          Distinction rigoureuse entre le tronc commun, les chapitres exclusifs à la Section Mathématiques (Tome 1) et les adaptations de profondeur propres à la Section Sciences Expérimentales (Tome 2), complétée par l’étude des sujets nationaux du Baccalauréat.
        </p>
      </section>

      {/* Coverage Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-2">
          <p className="text-xs text-stone-500 font-medium">Tome 1 · Section Mathématiques</p>
          <p className="font-serif text-3xl font-semibold text-[#1E3A8A] tabular-nums">
            {TOME_1_CHAPTERS.length} Chapitres
          </p>
          <p className="text-xs text-stone-600 leading-relaxed">
            Inclut Isométries, Déplacements &amp; Similitudes, Arithmétique dans ℤ, Coniques, Rolle/TAF/IAF et Suites adjacentes.
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-2">
          <p className="text-xs text-stone-500 font-medium">Tome 2 · Sciences Expérimentales</p>
          <p className="font-serif text-3xl font-semibold text-[#14532D] tabular-nums">
            {TOME_2_CHAPTERS.length} Chapitres
          </p>
          <p className="text-xs text-stone-600 leading-relaxed">
            <InlineMath content="Analyse approfondie ($\ln$, $\exp$, intégrales, suites), Complexes appliqués, Espace, Probabilités et Statistique à deux variables." />
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-2">
          <p className="text-xs text-stone-500 font-medium">Taux de couverture officielle</p>
          <p className="font-serif text-3xl font-semibold text-stone-900 tabular-nums">
            100 % CNP
          </p>
          <p className="text-xs text-stone-600 leading-relaxed">
            Chaque notion, démonstration exigible et compétence attendue des manuels nationaux figure dans son ouvrage dédié.
          </p>
        </div>
      </section>

      {/* Matrix Section */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900">
              1. Matrice comparative chapitre par chapitre
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {filteredMatrix.length} rubriques affichées sur {CURRICULUM_MATRIX.length} domaines du programme officiel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200">
              {(['Tous', 'Commun', 'Spécifique Bac Math', 'Adapté Sc. Exp'] as StatusFilter[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                    statusFilter === st ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as DomainFilter)}
              aria-label="Filtrer par domaine"
              className="px-3 py-1.5 text-xs font-medium bg-white border border-stone-300 rounded-lg text-stone-800"
            >
              <option value="Tous">Tous les domaines</option>
              <option value="Analyse">Analyse</option>
              <option value="Algèbre & Arithmétique">Algèbre &amp; Arithmétique</option>
              <option value="Géométrie">Géométrie</option>
              <option value="Probabilités & Statistique">Probabilités &amp; Statistique</option>
            </select>
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-[#FBF9F5] border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-4 py-3 font-semibold min-w-[210px]">Notion &amp; Statut</th>
                  <th className="px-4 py-3 font-semibold min-w-[240px] text-[#1E3A8A]">Section Mathématiques</th>
                  <th className="px-4 py-3 font-semibold min-w-[240px] text-[#14532D]">Section Sciences Exp.</th>
                  <th className="px-4 py-3 font-semibold min-w-[220px]">Compétences &amp; Pièges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 align-top">
                {filteredMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FBF9F5]/60">
                    <td className="px-4 py-4 space-y-1.5">
                      <div className="text-[11px] font-medium text-stone-500">
                        {row.domaine} <span aria-hidden="true">·</span>{' '}
                        <span
                          className={
                            row.statut === 'Spécifique Bac Math'
                              ? 'text-[#1E3A8A] font-semibold'
                              : row.statut === 'Adapté Sc. Exp'
                              ? 'text-[#9A3412] font-semibold'
                              : 'text-[#14532D] font-semibold'
                          }
                        >
                          {row.statut}
                        </span>
                      </div>
                      <p className="font-semibold text-stone-900 leading-snug">
                        <InlineMath content={row.notion} />
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-stone-700 leading-relaxed">
                      <InlineMath content={row.programmeMath} />
                    </td>
                    <td className="px-4 py-4 text-xs text-stone-700 leading-relaxed">
                      <InlineMath content={row.programmeSciences} />
                    </td>
                    <td className="px-4 py-4 text-xs space-y-2 leading-relaxed">
                      <p className="text-stone-800">
                        <strong className="font-semibold">Attendu : </strong>
                        <InlineMath content={row.competencesExamen} />
                      </p>
                      <p className="text-[#9A3412]">
                        <strong className="font-semibold">Piège : </strong>
                        <InlineMath content={row.erreursFrequentes} />
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quick Chapter Navigation Comparison */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#1E3A8A]">
            Sommaire Tome 1 — Section Mathématiques
          </h3>
          <div className="divide-y divide-stone-100">
            {TOME_1_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => onOpenChapter('math', ch.id)}
                className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FBF9F5] px-2 rounded transition-colors"
              >
                <span className="text-sm text-stone-800">
                  <span className="font-mono text-xs text-stone-400 mr-2 tabular-nums">
                    {String(ch.numero).padStart(2, '0')}
                  </span>
                  <InlineMath content={ch.titre} />
                </span>
                <span className="text-xs text-stone-500 shrink-0">
                  {ch.trimestre}
                  {ch.estSpecifiqueSectionMath ? ' · Spéc. Math' : ''}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#14532D]">
            Sommaire Tome 2 — Sciences Expérimentales
          </h3>
          <div className="divide-y divide-stone-100">
            {TOME_2_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => onOpenChapter('sciences', ch.id)}
                className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FBF9F5] px-2 rounded transition-colors"
              >
                <span className="text-sm text-stone-800">
                  <span className="font-mono text-xs text-stone-400 mr-2 tabular-nums">
                    {String(ch.numero).padStart(2, '0')}
                  </span>
                  <InlineMath content={ch.titre} />
                </span>
                <span className="text-xs text-stone-500 shrink-0">{ch.trimestre}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Official Bac Exam Analysis */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-stone-200 pb-4">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            Étude statistique et didactique des sessions nationales
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
            2. Analyse des épreuves officielles du Baccalauréat tunisien
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed max-w-4xl">
            <InlineMath content={BAC_ANALYSIS.presentation} />
          </p>
        </div>

        <div className="overflow-x-auto border border-stone-200 rounded-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FBF9F5] border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="px-4 py-3">Domaine d’évaluation</th>
                <th className="px-4 py-3">Barème Bac Math</th>
                <th className="px-4 py-3">Barème Sc. Exp.</th>
                <th className="px-4 py-3">Architecture des questions récurrentes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {BAC_ANALYSIS.chapitresDominants.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 font-semibold text-stone-900">{item.domaine}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#1E3A8A] tabular-nums whitespace-nowrap">
                    {item.poidsMath}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#14532D] tabular-nums whitespace-nowrap">
                    {item.poidsSciences}
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-700 leading-relaxed">
                    <InlineMath content={item.typesQuestions} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-5 space-y-3">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Enchaînements logiques classiques des sujets nationaux
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-700 list-disc pl-5">
              {BAC_ANALYSIS.enchainementsClassiques.map((ench, idx) => (
                <li key={idx} className="leading-relaxed">
                  <InlineMath content={ench} />
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FAF6F0] border border-[#D6CEBE] rounded-lg p-5 space-y-3">
            <h3 className="font-serif text-xl font-semibold text-[#9A3412]">
              Erreurs les plus coûteuses et remèdes de correction
            </h3>
            <div className="space-y-3">
              {BAC_ANALYSIS.erreursCouteuses.map((err, idx) => (
                <div key={idx} className="bg-white border border-stone-200 rounded-md p-3.5 text-xs space-y-1">
                  <p className="font-semibold text-stone-900">
                    <InlineMath content={err.erreur} />
                  </p>
                  <p className="text-[#9A3412] font-medium">{err.impact}</p>
                  <p className="text-stone-700">
                    <strong className="text-[#14532D]">Remède : </strong>
                    <InlineMath content={err.remede} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
