import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  Edit3,
  Plus,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import type { FieldAlert, NavSection, RiceField, RiceSeason } from '../types/rice';
import {
  APP_IMAGES,
  METHOD_LABELS,
  SEASON_LABELS,
  SOIL_TYPE_LABELS,
  buildFieldSchedule,
  computeFieldAlerts,
  formatKg,
  formatKhmerDate,
} from '../data/riceKnowledge';

interface OverviewViewProps {
  fields: RiceField[];
  selectedFieldId: string | null;
  onSelectField: (fieldId: string) => void;
  onNavigate: (section: NavSection) => void;
  onOpenAddField: () => void;
  onOpenEditField: (field: RiceField) => void;
  onToggleTask: (fieldId: string, taskId: string) => void;
}

export function OverviewView({
  fields,
  selectedFieldId,
  onSelectField,
  onNavigate,
  onOpenAddField,
  onOpenEditField,
  onToggleTask,
}: OverviewViewProps) {
  const [seasonFilter, setSeasonFilter] = useState<'all' | RiceSeason>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeField = useMemo(
    () => fields.find((f) => f.id === selectedFieldId) ?? fields[0] ?? null,
    [fields, selectedFieldId],
  );

  const activeSchedule = useMemo(
    () => (activeField ? buildFieldSchedule(activeField) : null),
    [activeField],
  );

  const filteredFields = useMemo(() => {
    if (seasonFilter === 'all') return fields;
    return fields.filter((f) => f.season === seasonFilter);
  }, [fields, seasonFilter]);

  const allAlerts = useMemo(() => computeFieldAlerts(fields), [fields]);
  const urgentCount = useMemo(
    () => allAlerts.filter((a) => a.urgency === 'overdue' || a.urgency === 'urgent').length,
    [allAlerts],
  );

  // Empty state when farmer has no fields yet
  if (!activeField || !activeSchedule) {
    return (
      <div className="bg-white border border-[#E5E7E1] rounded-xl p-8 md:p-12 text-center max-w-2xl mx-auto mt-8">
        <div className="w-20 h-20 mx-auto mb-5 rounded-xl overflow-hidden border border-[#E5E7E1] bg-[#F3F6F3] flex items-center justify-center">
          <img
            src={APP_IMAGES.seedling}
            alt="សំណាបស្រូវខ្ចី"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-xl font-semibold text-[#17211B] mb-2">
          ចាប់ផ្ដើមបញ្ចូលព័ត៌មានស្រែដំបូងរបស់អ្នក
        </h2>
        <p className="text-sm text-[#5C665E] max-w-md mx-auto mb-6 leading-relaxed">
          បំពេញឈ្មោះស្រែ ប្រភេទស្រូវប្រាំង ឬស្រូវវស្សា និងថ្ងៃទីដាំ ដើម្បីឱ្យកម្មវិធីបង្កើតកាលវិភាគដាក់ជី គ្រប់គ្រងទឹក និងជូនដំណឹងការថែទាំដោយស្វ័យប្រវត្តិ។
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAddField}
            className="h-11 px-5 inline-flex items-center gap-2 text-sm font-medium text-white bg-[#1B5E3A] rounded-lg hover:bg-[#14492C] transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            បន្ថែមស្រែដំបូង
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ai-doctor')}
            className="h-11 px-5 inline-flex items-center gap-2 text-sm font-medium text-[#17211B] bg-white border border-[#D4D9D0] rounded-lg hover:bg-[#F3F5F1] transition-colors whitespace-nowrap"
          >
            <Camera className="w-4 h-4 text-[#1B5E3A]" />
            ថតរូបពិនិត្យជំងឺដោយ AI
          </button>
        </div>
      </div>
    );
  }

  const nextFertilizerStage = activeSchedule.stages.find(
    (s) => s.fertilizers.length > 0 && s.fertilizers[0].kgPerHa > 0 && s.endDay >= activeSchedule.daysAfterPlanting,
  );

  const renderUrgencyLabel = (alert: FieldAlert) => {
    if (alert.urgency === 'overdue') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          ហួសកាលកំណត់
        </span>
      );
    }
    if (alert.urgency === 'urgent') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D97706]">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          ដល់ពេលត្រូវធ្វើ
        </span>
      );
    }
    if (alert.urgency === 'upcoming') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1B5E3A]">
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          ជិតដល់កាលកំណត់
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5C665E]">
        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
        តាមដានជំងឺ/សត្វល្អិត
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Active Field Visual Hero Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E7E1] bg-[#163122]">
        {!heroImgFailed ? (
          <img
            src={APP_IMAGES.heroPaddy}
            alt="វាលស្រែស្រូវកម្ពុជា"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : null}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F2418]/92 via-[#0F2418]/78 to-[#0F2418]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80">
              <span>{SEASON_LABELS[activeField.season]}</span>
              <span aria-hidden="true">·</span>
              <span>ពូជ {activeField.varietyName}</span>
              <span aria-hidden="true">·</span>
              <span>{METHOD_LABELS[activeField.plantingMethod]}</span>
              {activeField.soilType && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{SOIL_TYPE_LABELS[activeField.soilType]}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeField.areaHectares} ហិកតា</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                {activeField.name}
              </h1>
              <button
                type="button"
                onClick={() => onOpenEditField(activeField)}
                className="h-8 px-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 bg-white/12 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
              >
                <Edit3 className="w-3.5 h-3.5" />
                កែព័ត៌មាន
              </button>
            </div>

            <p className="text-sm text-white/85 leading-relaxed">
              ដំណាក់កាលបច្ចុប្បន្ន៖ <strong className="text-white">{activeSchedule.currentStage.nameKh}</strong> —{' '}
              {activeSchedule.currentStage.stageSummary}
            </p>

            {/* Progress Bar */}
            <div className="pt-1 max-w-lg">
              <div className="flex items-center justify-between text-xs text-white/80 mb-1.5 font-mono tabular-nums">
                <span>
                  ថ្ងៃទី {Math.max(0, activeSchedule.daysAfterPlanting)} / {activeSchedule.totalDays} ថ្ងៃ
                </span>
                <span>{activeSchedule.progressPercent}% · ប្រមូលផល {formatKhmerDate(activeSchedule.harvestDateStr)}</span>
              </div>
              <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4ADE80] rounded-full transition-transform duration-300"
                  style={{ width: `${activeSchedule.progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="h-11 px-5 inline-flex items-center gap-2 text-sm font-medium text-[#112A1C] bg-white rounded-lg hover:bg-[#F3F5F1] transition-colors whitespace-nowrap"
            >
              មើលតារាងថែទាំ និងដាក់ជី
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ai-doctor')}
              className="h-11 px-5 inline-flex items-center gap-2 text-sm font-medium text-white bg-[#1B5E3A] border border-white/20 rounded-lg hover:bg-[#14492C] transition-colors whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              ថតរូបឱ្យ AI ពិនិត្យ
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Tabular KPI Strip (full width row below hero) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5E7E1] rounded-xl p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs text-[#5C665E]">
            <span>អាយុដំណាំស្រូវបច្ចុប្បន្ន</span>
            <Sprout className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
          </div>
          <div className="text-2xl font-bold text-[#17211B] font-mono tabular-nums">
            {activeSchedule.daysAfterPlanting >= 0
              ? `ថ្ងៃទី ${activeSchedule.daysAfterPlanting}`
              : `-${Math.abs(activeSchedule.daysAfterPlanting)} ថ្ងៃ`}
          </div>
          <p className="text-xs text-[#5C665E] font-mono tabular-nums">
            នៅសល់ {activeSchedule.daysRemaining} ថ្ងៃទៀតដល់ពេលច្រូត
          </p>
        </div>

        <div className="bg-white border border-[#E5E7E1] rounded-xl p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs text-[#5C665E]">
            <span>តម្រូវការទឹកនៅដំណាក់កាលនេះ</span>
            <Droplets className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
          </div>
          <div className="text-sm font-semibold text-[#17211B] leading-snug line-clamp-2">
            {activeSchedule.currentStage.waterLevelKh}
          </div>
          <p className="text-xs text-[#5C665E]">
            ដំណាក់កាល៖ {activeSchedule.currentStage.shortNameKh}
          </p>
        </div>

        <div className="bg-white border border-[#E5E7E1] rounded-xl p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs text-[#5C665E]">
            <span>ការដាក់ជីបន្ទាប់ ({activeField.areaHectares} ហិកតា)</span>
            <Calendar className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
          </div>
          <div className="text-sm font-semibold text-[#17211B] leading-snug">
            {nextFertilizerStage
              ? nextFertilizerStage.fertilizers
                  .map((f) => `${f.formula}: ${formatKg(f.kgPerHa, activeField.areaHectares)} គ.ក`)
                  .join(' · ')
              : 'ឈប់ដាក់ជីតាមដី (ជិតប្រមូលផល)'}
          </div>
          <p className="text-xs text-[#5C665E]">
            {nextFertilizerStage ? nextFertilizerStage.fertilizerTitle : 'ត្រៀមបង្ហូរទឹកសម្ងួតស្រែ'}
          </p>
        </div>

        <div className="bg-white border border-[#E5E7E1] rounded-xl p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs text-[#5C665E]">
            <span>ការជូនដំណឹងថែទាំសរុប</span>
            <AlertTriangle
              className={`w-4 h-4 ${urgentCount > 0 ? 'text-[#D97706]' : 'text-[#16A34A]'}`}
              aria-hidden="true"
            />
          </div>
          <div className="text-2xl font-bold text-[#17211B] font-mono tabular-nums">
            {urgentCount > 0 ? `${urgentCount} កិច្ចការបន្ទាន់` : 'ល្អប្រសើរ'}
          </div>
          <p className="text-xs text-[#5C665E] font-mono tabular-nums">
            សរុប {allAlerts.length} ដំណឹង · {fields.length} ស្រែ
          </p>
        </div>
      </section>

      {/* Urgent Notifications & Care Alerts Feed */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl">
        <div className="px-6 py-4 border-b border-[#E5E7E1] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#17211B]">
              ដំណឹងថែទាំ ការដាក់ជី និងការប្រុងប្រយ័ត្នជំងឺ
            </h2>
            <p className="text-xs text-[#5C665E] mt-0.5">
              គណនាដោយស្វ័យប្រវត្តិតាមថ្ងៃដាំ និងដំណាក់កាលលូតលាស់នៃស្រែទាំងអស់របស់អ្នក
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ai-doctor')}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B5E3A] bg-[#F1F6F3] hover:bg-[#E4EFE8] rounded-lg transition-colors whitespace-nowrap"
          >
            <Camera className="w-3.5 h-3.5" />
            សង្ស័យមានជំងឺ? ថតរូបពិនិត្យ AI
          </button>
        </div>

        {allAlerts.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#16A34A] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#17211B]">
              កិច្ចការថែទាំទាំងអស់ត្រូវបានបំពេញទាន់ពេលវេលាហើយ!
            </p>
            <p className="text-xs text-[#5C665E] mt-1">
              អ្នកអាចចូលមើលកាលវិភាគដំណាក់កាលបន្ទាប់ ឬថតរូបស្លឹកស្រូវដើម្បីពិនិត្យសុខភាពបន្ថែម។
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#ECEEE8]">
            {allAlerts.slice(0, 8).map((alert) => (
              <div
                key={alert.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBF9] transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    {renderUrgencyLabel(alert)}
                    <span className="text-[#B8C0B9]" aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectField(alert.fieldId);
                        onNavigate('schedule');
                      }}
                      className="font-medium text-[#17211B] hover:text-[#1B5E3A] hover:underline"
                    >
                      {alert.fieldName}
                    </button>
                    <span className="text-[#B8C0B9]" aria-hidden="true">·</span>
                    <span className="text-[#5C665E]">{SEASON_LABELS[alert.season]}</span>
                    <span className="text-[#B8C0B9]" aria-hidden="true">·</span>
                    <span className="text-[#5C665E] font-mono tabular-nums">{alert.dueLabel}</span>
                  </div>

                  <h3 className="text-sm font-semibold text-[#17211B]">{alert.title}</h3>
                  <p className="text-xs text-[#5C665E] leading-relaxed max-w-3xl">{alert.detail}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {alert.taskId ? (
                    <button
                      type="button"
                      onClick={() => onToggleTask(alert.fieldId, alert.taskId!)}
                      className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B5E3A] bg-white border border-[#C6D6CC] hover:bg-[#F1F6F3] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      បានធ្វើរួច
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectField(alert.fieldId);
                        onNavigate('ai-doctor');
                      }}
                      className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#17211B] bg-white border border-[#D4D9D0] hover:bg-[#F3F5F1] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#1B5E3A]" />
                      ពិនិត្យរូបភាព
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* All Rice Fields High-Density Data Table */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7E1] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#17211B]">បញ្ជីស្រែដែលកំពុងតាមដាន</h2>
            <p className="text-xs text-[#5C665E] mt-0.5">
              ចុចលើស្រែណាមួយ ដើម្បីមើលកាលវិភាគដាក់ជី និងតម្រូវការដំណាំលម្អិត
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F3F5F1] rounded-lg border border-[#E5E7E1]">
            {(
              [
                { id: 'all', label: `ទាំងអស់ (${fields.length})` },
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7E1] bg-[#FAFBF9] text-xs font-medium text-[#5C665E]">
                <th className="py-3 px-6">ឈ្មោះស្រែ និងពូជស្រូវ</th>
                <th className="py-3 px-4">រដូវកាល</th>
                <th className="py-3 px-4">ថ្ងៃទីដាំ</th>
                <th className="py-3 px-4">ដំណាក់កាលបច្ចុប្បន្ន</th>
                <th className="py-3 px-4 text-right">អាយុ / វឌ្ឍនភាព</th>
                <th className="py-3 px-4 text-right">ផ្ទៃដី</th>
                <th className="py-3 px-6 text-right">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEE8] text-sm">
              {filteredFields.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 px-6 text-center text-sm text-[#5C665E]">
                    មិនទាន់មានស្រែសម្រាប់រដូវកាលនេះទេ។ ចុច «បន្ថែមស្រែថ្មី» ដើម្បីចុះឈ្មោះស្រែ។
                  </td>
                </tr>
              ) : (
                filteredFields.map((field) => {
                  const sched = buildFieldSchedule(field);
                  const isSelected = field.id === activeField.id;
                  return (
                    <tr
                      key={field.id}
                      onClick={() => onSelectField(field.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#F3F8F5]' : 'hover:bg-[#FAFBF9]'
                      }`}
                    >
                      <td className="py-3.5 px-6">
                        <div className="font-semibold text-[#17211B]">{field.name}</div>
                        <div className="text-xs text-[#5C665E] mt-0.5">
                          ពូជ {field.varietyName} · {METHOD_LABELS[field.plantingMethod]}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#37483D] whitespace-nowrap">
                        {SEASON_LABELS[field.season]}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono tabular-nums text-[#37483D] whitespace-nowrap">
                        {formatKhmerDate(field.plantingDate)}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#17211B]">
                        {sched.currentStage.shortNameKh}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                        <div className="text-xs font-semibold text-[#17211B]">
                          ថ្ងៃទី {Math.max(0, sched.daysAfterPlanting)} / {sched.totalDays}
                        </div>
                        <div className="text-[11px] text-[#5C665E]">{sched.progressPercent}%</div>
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs font-mono tabular-nums text-[#37483D] whitespace-nowrap">
                        {field.areaHectares} ហ.ត
                      </td>
                      <td className="py-3.5 px-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectField(field.id);
                            onNavigate('schedule');
                          }}
                          className="text-xs font-medium text-[#1B5E3A] hover:underline"
                        >
                          មើលកាលវិភាគ
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
