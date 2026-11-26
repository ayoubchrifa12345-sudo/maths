import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  ERREURS_FREQUENTES,
  FORMULAIRE_COMPLET,
  GUIDE_METHODES,
  GUIDE_REDACTION,
  PROBLEMES_TRANSVERSAUX,
  REVISION_SHEETS,
} from '../data/examsAndTools';
import { SOURCES_VERIFIEES } from '../data/sourcesAndCurriculum';
import { SectionId } from '../types/mathBook';
import { InlineMath, MathRenderer } from './MathRenderer';

interface ToolsAndSourcesViewProps {
  onOpenChapter: (section: SectionId, chapterId: string) => void;
}

type ToolsTab =
  | 'fiches'
  | 'formulaire'
  | 'methodes'
  | 'erreurs'
  | 'redaction'
  | 'transversaux'
  | 'sources';

export const ToolsAndSourcesView: React.FC<ToolsAndSourcesViewProps> = ({ onOpenChapter }) => {
  const [activeTab, setActiveTab] = useState<ToolsTab>('fiches');
  const [openTransversal, setOpenTransversal] = useState<Record<string, boolean>>({});

  const tabs: { id: ToolsTab; label: string }[] = [
    { id: 'fiches', label: 'Fiches de révision' },
    { id: 'formulaire', label: 'Formulaire complet' },
    { id: 'methodes', label: 'Guide des méthodes' },
    { id: 'erreurs', label: 'Erreurs fréquentes' },
    { id: 'redaction', label: 'Guide de rédaction' },
    { id: 'transversaux', label: 'Problèmes transversaux' },
    { id: 'sources', label: 'Registre des sources' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <section className="border-b border-stone-200 pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Boîte à outils du candidat · Références vérifiées
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
          Outils de révision, formulaire et bibliographie officielle
        </h1>
        <p className="text-sm text-stone-600 max-w-3xl">
          Synthèses rapides, formulaire transversal des deux sections, méthodologie de rédaction exigée aux épreuves nationales et registre hiérarchisé des sources consultées.
        </p>
      </section>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F3EFE6] border border-stone-200 rounded-xl w-fit no-print">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
              activeTab === tab.id ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: FICHES DE RÉVISION */}
      {activeTab === 'fiches' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVISION_SHEETS.map((sheet) => (
            <article key={sheet.chapterId} className="bg-white border border-stone-200 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      sheet.section === 'math' ? 'text-[#1E3A8A]' : 'text-[#14532D]'
                    }`}
                  >
                    {sheet.section === 'math' ? 'Tome 1 · Section Mathématiques' : 'Tome 2 · Sciences Expérimentales'}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-stone-900 mt-0.5">
                    <InlineMath content={sheet.titre} />
                  </h2>
                </div>
                <button
                  onClick={() => onOpenChapter(sheet.section, sheet.chapterId)}
                  className="text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 shrink-0"
                >
                  Ouvrir le chapitre
                </button>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-1.5">L’essentiel</p>
                <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                  {sheet.essentiel.map((item, idx) => (
                    <li key={idx}>
                      <InlineMath content={item} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-1.5">Réflexes d’examen</p>
                <ul className="list-disc pl-4 space-y-1 text-sm text-stone-700">
                  {sheet.reflexes.map((ref, idx) => (
                    <li key={idx}>
                      <InlineMath content={ref} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-3.5 space-y-2">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-stone-500">Formules clés</p>
                <div className="space-y-1.5">
                  {sheet.formulesCles.map((f, idx) => (
                    <MathRenderer key={idx} content={`$$${f}$$`} className="text-sm" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 2: FORMULAIRE COMPLET */}
      {activeTab === 'formulaire' && (
        <section className="space-y-6">
          {FORMULAIRE_COMPLET.map((grp, gIdx) => (
            <div key={gIdx} className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#FBF9F5] border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-stone-900">{grp.domaine}</h2>
                <span className="text-xs font-medium text-stone-600">{grp.section}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500 bg-white">
                    <tr>
                      <th className="px-5 py-3">Résultat / Identité</th>
                      <th className="px-5 py-3">Formule mathématique</th>
                      <th className="px-5 py-3">Conditions de validité</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {grp.formules.map((f, fIdx) => (
                      <tr key={fIdx}>
                        <td className="px-5 py-3 font-medium text-stone-900">
                          <InlineMath content={f.nom} />
                        </td>
                        <td className="px-5 py-3">
                          <MathRenderer content={`$${f.latex}$`} className="text-sm" />
                        </td>
                        <td className="px-5 py-3 text-xs text-stone-600">
                          <MathRenderer content={`$${f.conditions}$`} className="text-xs" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 3: GUIDE DES MÉTHODES */}
      {activeTab === 'methodes' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDE_METHODES.map((m, idx) => (
            <article key={idx} className="bg-white border border-stone-200 rounded-xl p-6 space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">
                <InlineMath content={m.titre} />
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-stone-700 pt-2">
                {m.etapes.map((step, sIdx) => (
                  <li key={sIdx} className="leading-relaxed">
                    <InlineMath content={step} />
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </section>
      )}

      {/* TAB 4: ERREURS FRÉQUENTES */}
      {activeTab === 'erreurs' && (
        <section className="space-y-4">
          {ERREURS_FREQUENTES.map((item, idx) => (
            <article key={idx} className="bg-white border border-stone-200 rounded-xl p-6 space-y-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#9A3412]">{item.domaine}</p>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-[#FAF6F0] border border-[#D6CEBE] rounded-lg p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#9A3412]">Erreur fréquente</p>
                  <MathRenderer content={item.erreurFautive} className="text-sm" />
                </div>
                <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1">
                  <p className="text-xs font-semibold text-stone-700">Pourquoi c’est faux</p>
                  <MathRenderer content={item.pourquoiFaux} className="text-sm" />
                </div>
                <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#14532D]">Rédaction rigoureuse</p>
                  <MathRenderer content={item.correctionRigoureuse} className="text-sm" />
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 5: GUIDE DE RÉDACTION */}
      {activeTab === 'redaction' && (
        <section className="space-y-4">
          {GUIDE_REDACTION.map((g, idx) => (
            <article key={idx} className="bg-white border border-stone-200 rounded-xl p-6 space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">{g.titre}</h2>
              <MathRenderer content={g.conseil} className="text-[15px]" />
            </article>
          ))}
        </section>
      )}

      {/* TAB 6: PROBLÈMES TRANSVERSAUX */}
      {activeTab === 'transversaux' && (
        <section className="space-y-6">
          {PROBLEMES_TRANSVERSAUX.map((pb) => (
            <article key={pb.id} className="bg-white border border-stone-200 rounded-xl p-6 space-y-4">
              <div>
                <p className="text-xs text-stone-500">
                  Compétences : <InlineMath content={pb.competences.join(' · ')} />
                </p>
                <h2 className="font-serif text-2xl font-semibold text-stone-900 mt-1">
                  <InlineMath content={pb.titre} />
                </h2>
              </div>
              <MathRenderer content={pb.contexte} className="text-sm font-medium" />
              <div className="space-y-3">
                {pb.questions.map((q) => {
                  const key = `${pb.id}-${q.label}`;
                  const open = !!openTransversal[key];
                  return (
                    <div key={key} className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-sm text-stone-800">
                          <span className="font-mono font-semibold mr-2">{q.label}.</span>
                          <MathRenderer content={q.enonce} className="inline text-sm" />
                        </div>
                        <button
                          onClick={() => setOpenTransversal((p) => ({ ...p, [key]: !p[key] }))}
                          className="px-2.5 py-1 text-xs font-medium bg-white border border-stone-300 rounded text-stone-800 hover:bg-stone-50 shrink-0"
                        >
                          {open ? 'Masquer' : 'Solution'}
                        </button>
                      </div>
                      {open && (
                        <div className="pt-2 border-t border-stone-200">
                          <MathRenderer content={q.correction} className="text-sm" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 7: REGISTRE DES SOURCES VÉRIFIÉES */}
      {activeTab === 'sources' && (
        <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-stone-200 bg-[#FBF9F5]">
            <h2 className="font-serif text-2xl font-semibold text-stone-900">
              Registre vérifié et hiérarchisé des sources pédagogiques
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              Classées par rang d’autorité institutionnelle (1 : Ministère / CNP ; 2 : Annales &amp; Lycées Pilotes ; 3 : Portails spécialisés ; 4 : Références francophones).
            </p>
          </div>
          <div className="divide-y divide-stone-200">
            {SOURCES_VERIFIEES.map((src) => (
              <div key={src.id} className="p-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-4xl">
                  <div className="text-xs text-stone-500 font-medium">
                    <span className="font-mono font-semibold text-stone-800">Rang {src.rangAutorite}</span>{' '}
                    <span aria-hidden="true">·</span> {src.typeRessource} <span aria-hidden="true">·</span>{' '}
                    {src.auteurOuInstitution}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-stone-900">{src.titre}</h3>
                  <p className="text-xs text-[#14532D] font-medium">Conformité : {src.conformiteTunisie}</p>
                  <p className="text-sm text-stone-600 leading-relaxed">{src.interetPedagogique}</p>
                </div>
                <a
                  href={src.lien}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-medium border border-stone-300 rounded-lg text-stone-800 hover:bg-stone-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  Consulter
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
