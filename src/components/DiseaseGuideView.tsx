import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Camera, Search, ShieldCheck } from 'lucide-react';
import type { DiseaseInfo, NavSection, RiceSeason } from '../types/rice';
import { RICE_DISEASES, SEASON_LABELS } from '../data/riceKnowledge';

interface DiseaseGuideViewProps {
  initialDiseaseId: string | null;
  onNavigate: (section: NavSection) => void;
}

const CATEGORY_LABELS: Record<DiseaseInfo['category'], string> = {
  disease: 'ជំងឺផ្សិត និងបាក់តេរី',
  pest: 'សត្វល្អិត និងខ្យង',
  nutrient: 'កង្វះសារធាតុចិញ្ចឹម',
};

export function DiseaseGuideView({ initialDiseaseId, onNavigate }: DiseaseGuideViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | DiseaseInfo['category']>('all');
  const [seasonFilter, setSeasonFilter] = useState<'all' | RiceSeason>('all');
  const [selectedId, setSelectedId] = useState<string>(initialDiseaseId ?? RICE_DISEASES[0].id);

  useEffect(() => {
    if (initialDiseaseId) {
      setSelectedId(initialDiseaseId);
    }
  }, [initialDiseaseId]);

  const filteredDiseases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RICE_DISEASES.filter((d) => {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (seasonFilter !== 'all' && !d.seasons.includes(seasonFilter)) return false;
      if (!q) return true;
      return (
        d.nameKh.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.symptoms.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, categoryFilter, seasonFilter]);

  const activeDisease = useMemo(
    () =>
      filteredDiseases.find((d) => d.id === selectedId) ??
      filteredDiseases[0] ??
      RICE_DISEASES[0],
    [filteredDiseases, selectedId],
  );

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#17211B]">
              មគ្គុទ្ទេសក៍ជំងឺ សត្វល្អិត និងកង្វះជីលើដំណាំស្រូវ
            </h1>
            <p className="text-sm text-[#5C665E] mt-1">
              ស្វែងរករោគសញ្ញា វិធីព្យាបាល និងវិធីការពារជំងឺស្រូវប្រាំង និងស្រូវវស្សាដែលជួបប្រទះញឹកញាប់នៅកម្ពុជា
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ai-doctor')}
            className="h-10 px-4 inline-flex items-center gap-2 text-xs font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Camera className="w-4 h-4" />
            មិនប្រាកដជាជំងឺអ្វី? ថតរូបឱ្យ AI ពិនិត្យ
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#ECEEE8]">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#8A948C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ស្វែងរកឈ្មោះជំងឺ ឬរោគសញ្ញា (ឧ. មមាចត្នោត, ស្លឹកលឿង)..."
              className="w-full h-10 pl-10 pr-3.5 text-sm bg-[#FAFBF9] border border-[#D4D9D0] rounded-lg text-[#17211B] placeholder:text-[#8A948C] focus:outline-none focus:bg-white focus:border-[#1B5E3A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-[#F3F5F1] rounded-lg border border-[#E5E7E1]">
              {(
                [
                  { id: 'all', label: 'ទាំងអស់' },
                  { id: 'disease', label: 'ជំងឺ' },
                  { id: 'pest', label: 'សត្វល្អិត' },
                  { id: 'nutrient', label: 'កង្វះជី' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    categoryFilter === tab.id
                      ? 'bg-white text-[#17211B] border border-[#D4D9D0]'
                      : 'text-[#5C665E] hover:text-[#17211B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F3F5F1] rounded-lg border border-[#E5E7E1]">
              {(
                [
                  { id: 'all', label: 'គ្រប់រដូវ' },
                  { id: 'dry', label: 'ស្រូវប្រាំង' },
                  { id: 'wet', label: 'ស្រូវវស្សា' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSeasonFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    seasonFilter === tab.id
                      ? 'bg-white text-[#17211B] border border-[#D4D9D0]'
                      : 'text-[#5C665E] hover:text-[#17211B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Master-Detail Disease Library */}
      {filteredDiseases.length === 0 ? (
        <div className="bg-white border border-[#E5E7E1] rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-[#17211B]">មិនមានលទ្ធផលត្រូវនឹងពាក្យស្វែងរកទេ</p>
          <p className="text-xs text-[#5C665E] mt-1">
            សូមសាកល្បងពាក្យគន្លឹះផ្សេង ឬថតរូបស្លឹកស្រូវផ្ទាល់ដើម្បីឱ្យ AI ជួយពិនិត្យ។
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Scannable Disease List */}
          <div className="lg:col-span-5 bg-white border border-[#E5E7E1] rounded-xl divide-y divide-[#ECEEE8] overflow-hidden">
            {filteredDiseases.map((item) => {
              const isSelected = item.id === activeDisease.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 transition-colors block ${
                    isSelected ? 'bg-[#F1F7F4]' : 'hover:bg-[#FAFBF9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="text-[#5C665E]">{CATEGORY_LABELS[item.category]}</span>
                    <span
                      className={`font-semibold ${
                        item.severity === 'high' ? 'text-[#DC2626]' : 'text-[#D97706]'
                      }`}
                    >
                      {item.severity === 'high' ? 'គ្រោះថ្នាក់ខ្ពស់' : 'មធ្យម'}
                    </span>
                  </div>
                  <h3
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-[#1B5E3A]' : 'text-[#17211B]'
                    }`}
                  >
                    {item.nameKh}
                  </h3>
                  <p className="text-xs text-[#5C665E] mt-1 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Selected Disease Detailed Field Sheet */}
          <div className="lg:col-span-7 bg-white border border-[#E5E7E1] rounded-xl divide-y divide-[#ECEEE8]">
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C665E]">
                <span>{CATEGORY_LABELS[activeDisease.category]}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeDisease.seasons.map((s) => SEASON_LABELS[s]).join(' និង ')}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    activeDisease.severity === 'high' ? 'text-[#DC2626]' : 'text-[#D97706]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {activeDisease.severity === 'high' ? 'ហានិភ័យខ្ពស់' : 'ហានិភ័យមធ្យម'}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#17211B]">{activeDisease.nameKh}</h2>
                <p className="text-xs text-[#5C665E] mt-0.5 italic">{activeDisease.nameEn}</p>
              </div>

              <p className="text-sm text-[#37483D] leading-relaxed">{activeDisease.summary}</p>

              <p className="text-xs text-[#5C665E]">
                ដំណាក់កាលងាយកើតឡើង៖{' '}
                <span className="text-[#17211B] font-medium">
                  {activeDisease.commonStages.join(' · ')}
                </span>
              </p>

              {activeDisease.referenceImage && (
                <div className="pt-2">
                  <div className="rounded-lg overflow-hidden border border-[#E5E7E1] max-w-md aspect-[4/3] bg-[#F3F5F1]">
                    <img
                      src={activeDisease.referenceImage}
                      alt={activeDisease.nameKh}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 space-y-2">
              <h3 className="text-sm font-semibold text-[#17211B]">រោគសញ្ញាសម្គាល់លើដើមស្រូវ</h3>
              <ul className="space-y-1.5 text-sm text-[#37483D] list-disc pl-5">
                {activeDisease.symptoms.map((sym, i) => (
                  <li key={i} className="leading-relaxed">
                    {sym}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5C665E] pt-2 leading-relaxed">
                <strong className="text-[#17211B]">មូលហេតុចម្បង៖</strong> {activeDisease.causes}
              </p>
            </div>

            <div className="p-6 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#17211B]">វិធីព្យាបាល និងគ្រប់គ្រងនៅក្នុងស្រែ</h3>
              <ol className="space-y-2 text-sm text-[#17211B]">
                {activeDisease.treatment.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#1B5E3A] mt-0.5 shrink-0">
                      ០{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-6 space-y-2 bg-[#FAFBF9] rounded-b-xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#17211B]">
                <ShieldCheck className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                <h3>វិធីការពារជាមុន</h3>
              </div>
              <ul className="space-y-1.5 text-xs text-[#4B554E] list-disc pl-5">
                {activeDisease.prevention.map((tip, i) => (
                  <li key={i} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
