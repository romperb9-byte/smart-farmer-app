import React, { useEffect, useMemo, useState } from 'react';
import {
  Bug,
  Calendar,
  Camera,
  Check,
  Droplets,
  Edit3,
  FlaskConical,
  Leaf,
  Plus,
} from 'lucide-react';
import type { NavSection, RiceField } from '../types/rice';
import {
  METHOD_LABELS,
  RICE_DISEASES,
  SEASON_LABELS,
  SOIL_TYPE_LABELS,
  buildFieldSchedule,
  formatKg,
  formatKhmerDate,
} from '../data/riceKnowledge';

interface CareScheduleViewProps {
  field: RiceField | null;
  onToggleTask: (fieldId: string, taskId: string) => void;
  onOpenEditField: (field: RiceField) => void;
  onOpenAddField: () => void;
  onNavigate: (section: NavSection) => void;
  onSelectDisease: (diseaseId: string) => void;
}

export function CareScheduleView({
  field,
  onToggleTask,
  onOpenEditField,
  onOpenAddField,
  onNavigate,
  onSelectDisease,
}: CareScheduleViewProps) {
  const schedule = useMemo(() => (field ? buildFieldSchedule(field) : null), [field]);
  const [selectedStageId, setSelectedStageId] = useState<string>('stage-1');

  useEffect(() => {
    if (schedule) {
      setSelectedStageId(schedule.currentStage.id);
    }
  }, [field?.id, schedule?.currentStage.id]);

  if (!field || !schedule) {
    return (
      <div className="bg-white border border-[#E5E7E1] rounded-xl p-10 text-center max-w-xl mx-auto mt-8">
        <h2 className="text-lg font-semibold text-[#17211B] mb-2">មិនទាន់មានស្រែសម្រាប់មើលកាលវិភាគ</h2>
        <p className="text-sm text-[#5C665E] mb-5">
          សូមបន្ថែមឈ្មោះស្រែ ពូជស្រូវ និងថ្ងៃទីដាំជាមុនសិន ដើម្បីទទួលបានកាលវិភាគដាក់ជី និងការថែទាំលម្អិត។
        </p>
        <button
          type="button"
          onClick={onOpenAddField}
          className="h-10 px-5 inline-flex items-center gap-2 text-sm font-medium text-white bg-[#1B5E3A] rounded-lg hover:bg-[#14492C] transition-colors"
        >
          <Plus className="w-4 h-4" />
          បន្ថែមស្រែថ្មី
        </button>
      </div>
    );
  }

  const activeStage =
    schedule.stages.find((s) => s.id === selectedStageId) ?? schedule.currentStage;
  const completedSet = new Set(field.completedTaskIds);
  const stageDiseases = RICE_DISEASES.filter((d) => activeStage.diseaseIds.includes(d.id));

  const totalFertilizerSummary = useMemo(() => {
    const totals = new Map<string, { formula: string; nameKh: string; kgPerHa: number }>();
    for (const st of schedule.stages) {
      for (const f of st.fertilizers) {
        if (f.kgPerHa <= 0) continue;
        const existing = totals.get(f.formula);
        if (existing) {
          existing.kgPerHa += f.kgPerHa;
        } else {
          totals.set(f.formula, { formula: f.formula, nameKh: f.nameKh, kgPerHa: f.kgPerHa });
        }
      }
    }
    return Array.from(totals.values());
  }, [schedule]);

  return (
    <div className="space-y-6">
      {/* Field Header Strip */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C665E]">
            <span>{SEASON_LABELS[field.season]}</span>
            <span aria-hidden="true">·</span>
            <span>ពូជ {field.varietyName}</span>
            <span aria-hidden="true">·</span>
            <span>{METHOD_LABELS[field.plantingMethod]}</span>
            {field.soilType && (
              <>
                <span aria-hidden="true">·</span>
                <span>{SOIL_TYPE_LABELS[field.soilType]}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{field.areaHectares} ហិកតា</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              ដាំថ្ងៃ {formatKhmerDate(field.plantingDate)}
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-[#17211B]">{field.name}</h1>
          <p className="text-xs text-[#5C665E] font-mono tabular-nums">
            អាយុស្រូវបច្ចុប្បន្ន៖ ថ្ងៃទី {Math.max(0, schedule.daysAfterPlanting)} / {schedule.totalDays} ថ្ងៃ ·
            រំពឹងប្រមូលផល៖ {formatKhmerDate(schedule.harvestDateStr)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEditField(field)}
            className="h-10 px-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#17211B] bg-white border border-[#D4D9D0] hover:bg-[#F3F5F1] rounded-lg transition-colors whitespace-nowrap"
          >
            <Edit3 className="w-3.5 h-3.5" />
            កែព័ត៌មានស្រែ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ai-doctor')}
            className="h-10 px-4 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-lg transition-colors whitespace-nowrap"
          >
            <Camera className="w-3.5 h-3.5" />
            ថតរូបពិនិត្យដំណាំនេះ
          </button>
        </div>
      </section>

      {/* Interactive 6-Stage Growth Timeline Stepper */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl p-5">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-sm font-semibold text-[#17211B]">
            ដំណាក់កាលលូតលាស់ទាំង ៦ (ចុចដើម្បីមើលវិធីថែទាំ និងដាក់ជី)
          </h2>
          <span className="text-xs text-[#5C665E] font-mono tabular-nums">
            ដំណាក់កាលបច្ចុប្បន្ន៖ ទី {schedule.currentStage.order} / 6
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5">
          {schedule.stages.map((st) => {
            const isSelected = st.id === activeStage.id;
            const isCurrent = st.id === schedule.currentStage.id;
            const isPast = schedule.daysAfterPlanting > st.endDay;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelectedStageId(st.id)}
                className={`text-left p-3.5 rounded-lg border transition-colors ${
                  isSelected
                    ? 'bg-[#1B5E3A] text-white border-[#1B5E3A]'
                    : isCurrent
                      ? 'bg-[#F1F7F4] text-[#17211B] border-[#1B5E3A]/50 hover:bg-[#E7F2EC]'
                      : 'bg-white text-[#17211B] border-[#E5E7E1] hover:bg-[#FAFBF9]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums mb-1">
                  <span className={isSelected ? 'text-white/80' : 'text-[#5C665E]'}>
                    ០{st.order}. ថ្ងៃ {st.startDay}–{st.endDay}
                  </span>
                  {isCurrent && (
                    <span
                      className={`font-sans font-semibold ${
                        isSelected ? 'text-[#A7F3D0]' : 'text-[#1B5E3A]'
                      }`}
                    >
                      ឥឡូវ
                    </span>
                  )}
                  {!isCurrent && isPast && (
                    <span className={isSelected ? 'text-white/75' : 'text-[#16A34A]'}>រួច</span>
                  )}
                </div>
                <div className="text-xs font-semibold leading-snug truncate">{st.shortNameKh}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Stage Agronomic Prescription (2-column balanced layout) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Water, Crop Needs & Fertilizer Prescription */}
        <div className="lg:col-span-7 bg-white border border-[#E5E7E1] rounded-xl divide-y divide-[#ECEEE8]">
          {/* Stage Title & Dates */}
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C665E] font-mono tabular-nums mb-1.5">
              <span>ដំណាក់កាលទី {activeStage.order}</span>
              <span aria-hidden="true">·</span>
              <span>
                ថ្ងៃទី {activeStage.startDay} – {activeStage.endDay}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {formatKhmerDate(activeStage.startDateStr)} – {formatKhmerDate(activeStage.endDateStr)}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#17211B]">{activeStage.nameKh}</h2>
            <p className="text-sm text-[#4B554E] mt-1 leading-relaxed">{activeStage.stageSummary}</p>
          </div>

          {/* Water Management & Crop Needs */}
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Droplets className="w-5 h-5 text-[#1B5E3A] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#17211B]">ការគ្រប់គ្រងទឹកក្នុងស្រែ</h3>
                <p className="text-sm text-[#37483D] mt-1 leading-relaxed">{activeStage.waterLevelKh}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <Leaf className="w-5 h-5 text-[#1B5E3A] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#17211B]">ដំណាំត្រូវការអ្វីខ្លះនៅពេលនេះ?</h3>
                <ul className="space-y-1.5 text-sm text-[#37483D] list-disc pl-4">
                  {activeStage.cropNeeds.map((need, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Fertilizer Prescription scaled to field hectares */}
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-[#1B5E3A]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#17211B]">
                  {activeStage.fertilizerTitle}
                </h3>
              </div>
              <span className="text-xs text-[#5C665E] font-mono tabular-nums">
                គណនាសម្រាប់ផ្ទៃដី {field.areaHectares} ហិកតា
              </span>
            </div>

            {activeStage.fertilizers.length === 0 ? (
              <p className="text-sm text-[#5C665E]">
                នៅដំណាក់កាលនេះត្រូវឈប់ដាក់ជីទាំងស្រុង ដើម្បីឱ្យគ្រាប់ស្រូវទុំស្មើ និងសន្សំចំណាយ។
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7E1] text-xs font-medium text-[#5C665E]">
                      <th className="py-2.5 pr-4">ប្រភេទជី និងរូបមន្ត</th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">កម្រិត / ១ ហ.ត</th>
                      <th className="py-2.5 pl-3 text-right whitespace-nowrap">
                        សរុប ({field.areaHectares} ហ.ត)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEEE8] text-sm">
                    {activeStage.fertilizers.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4">
                          <div className="font-semibold text-[#17211B]">
                            {item.nameKh}{' '}
                            <span className="font-mono text-xs text-[#1B5E3A]">({item.formula})</span>
                          </div>
                          <div className="text-xs text-[#5C665E] mt-0.5">{item.purpose}</div>
                          <div className="text-xs text-[#37483D] mt-0.5">
                            វិធីបាច៖ {item.applicationTip}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-xs text-[#37483D] whitespace-nowrap align-top">
                          {item.kgPerHa > 0 ? `${item.kgPerHa} គ.ក` : '—'}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono tabular-nums text-sm font-semibold text-[#1B5E3A] whitespace-nowrap align-top">
                          {item.kgPerHa > 0 ? `${formatKg(item.kgPerHa, field.areaHectares)} គ.ក` : '០ គ.ក'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right 5 Cols: Actionable Care Checklist & Stage Disease Watch */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tasks Checklist */}
          <div className="bg-white border border-[#E5E7E1] rounded-xl">
            <div className="px-5 py-4 border-b border-[#E5E7E1] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#17211B]">ការងារថែទាំត្រូវធ្វើក្នុងដំណាក់កាលនេះ</h3>
              <Calendar className="w-4 h-4 text-[#5C665E]" aria-hidden="true" />
            </div>
            <div className="divide-y divide-[#ECEEE8]">
              {activeStage.tasks.map((task) => {
                const isDone = completedSet.has(task.id);
                const isOverdue = !isDone && task.dayDue < schedule.daysAfterPlanting;
                return (
                  <div key={task.id} className="p-4 flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleTask(field.id, task.id)}
                      aria-label={isDone ? 'ដកធីកការងារ' : 'ធីកថាបានធ្វើរួច'}
                      className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-[#1B5E3A] border-[#1B5E3A] text-white'
                          : 'bg-white border-[#C5CCC4] hover:border-[#1B5E3A]'
                      }`}
                    >
                      {isDone && <Check className="w-4 h-4" />}
                    </button>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono tabular-nums">
                        <span className="text-[#5C665E]">
                          ថ្ងៃទី {task.dayDue} · {formatKhmerDate(task.dueDateStr)}
                        </span>
                        {isOverdue && (
                          <span className="font-sans font-semibold text-[#DC2626]">ហួសកំណត់</span>
                        )}
                        {isDone && (
                          <span className="font-sans font-semibold text-[#16A34A]">បានធ្វើរួច</span>
                        )}
                      </div>
                      <p
                        className={`text-sm font-semibold ${
                          isDone ? 'line-through text-[#8A948C]' : 'text-[#17211B]'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-[#5C665E] leading-relaxed">{task.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage-Specific Disease & Pest Risks */}
          <div className="bg-white border border-[#E5E7E1] rounded-xl">
            <div className="px-5 py-4 border-b border-[#E5E7E1] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bug className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#17211B]">ជំងឺ និងសត្វល្អិតត្រូវប្រុងប្រយ័ត្ន</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('diseases')}
                className="text-xs font-medium text-[#1B5E3A] hover:underline whitespace-nowrap"
              >
                មើលទាំងអស់
              </button>
            </div>

            <div className="divide-y divide-[#ECEEE8]">
              {stageDiseases.map((dis) => (
                <button
                  key={dis.id}
                  type="button"
                  onClick={() => {
                    onSelectDisease(dis.id);
                    onNavigate('diseases');
                  }}
                  className="w-full text-left px-5 py-3.5 hover:bg-[#FAFBF9] transition-colors block"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#17211B]">{dis.nameKh}</span>
                    <span
                      className={`text-xs font-medium shrink-0 ${
                        dis.severity === 'high' ? 'text-[#DC2626]' : 'text-[#D97706]'
                      }`}
                    >
                      {dis.severity === 'high' ? 'ហានិភ័យខ្ពស់' : 'ហានិភ័យមធ្យម'}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C665E] mt-1 line-clamp-2 leading-relaxed">
                    {dis.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Season Fertilizer Budget Summary Table */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7E1] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#17211B]">
              សរុបបរិមាណជីពេញមួយរដូវសម្រាប់ស្រែ «{field.name}»
            </h2>
            <p className="text-xs text-[#5C665E] mt-0.5">
              ជួយកសិកររៀបចំផែនការទិញជីទុកជាមុនតាមស្តង់ដារក្សេត្រសាស្ត្រ ({SEASON_LABELS[field.season]})
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#1B5E3A] font-semibold">
            ផ្ទៃដី៖ {field.areaHectares} ហិកតា
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7E1] bg-[#FAFBF9] text-xs font-medium text-[#5C665E]">
                <th className="py-3 px-6">ឈ្មោះជី</th>
                <th className="py-3 px-4">រូបមន្ត</th>
                <th className="py-3 px-4 text-right">កម្រិតសរុប / ១ ហិកតា</th>
                <th className="py-3 px-6 text-right">សរុបត្រូវការ ({field.areaHectares} ហិកតា)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEE8] text-sm">
              {totalFertilizerSummary.map((row) => (
                <tr key={row.formula}>
                  <td className="py-3 px-6 font-medium text-[#17211B]">{row.nameKh}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[#5C665E]">{row.formula}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#37483D]">
                    {row.kgPerHa} គ.ក
                  </td>
                  <td className="py-3 px-6 text-right font-mono tabular-nums font-semibold text-[#1B5E3A]">
                    {formatKg(row.kgPerHa, field.areaHectares)} គ.ក
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
