import React, { useEffect, useMemo, useState } from 'react';
import { X, Calendar, Sprout, Trash2 } from 'lucide-react';
import type { PlantingMethod, RiceField, RiceSeason, SoilType } from '../types/rice';
import {
  RICE_VARIETIES,
  SEASON_LABELS,
  METHOD_LABELS,
  SOIL_TYPES,
  addDaysToDateStr,
  formatKhmerDate,
  getTodayDateStr,
  diffDaysFromToday,
} from '../data/riceKnowledge';

interface FieldModalProps {
  isOpen: boolean;
  editingField: RiceField | null;
  onClose: () => void;
  onSave: (field: RiceField) => void;
  onDelete?: (fieldId: string) => void;
}

export function FieldModal({
  isOpen,
  editingField,
  onClose,
  onSave,
  onDelete,
}: FieldModalProps) {
  const [name, setName] = useState('');
  const [season, setSeason] = useState<RiceSeason>('dry');
  const [varietyId, setVarietyId] = useState('sen-kra-ob');
  const [customVarietyName, setCustomVarietyName] = useState('');
  const [durationDays, setDurationDays] = useState(105);
  const [plantingDate, setPlantingDate] = useState(getTodayDateStr());
  const [plantingMethod, setPlantingMethod] = useState<PlantingMethod>('broadcast');
  const [soilType, setSoilType] = useState<SoilType>('alluvial');
  const [areaHectares, setAreaHectares] = useState('1.0');
  const [locationNote, setLocationNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const seasonVarieties = useMemo(
    () => RICE_VARIETIES.filter((v) => v.season === season),
    [season],
  );

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setConfirmDelete(false);

    if (editingField) {
      setName(editingField.name);
      setSeason(editingField.season);
      const known = RICE_VARIETIES.find((v) => v.id === editingField.varietyId);
      if (known) {
        setVarietyId(known.id);
        setCustomVarietyName('');
      } else {
        setVarietyId('custom');
        setCustomVarietyName(editingField.varietyName);
      }
      setDurationDays(editingField.durationDays);
      setPlantingDate(editingField.plantingDate);
      setPlantingMethod(editingField.plantingMethod);
      setSoilType(editingField.soilType ?? 'alluvial');
      setAreaHectares(String(editingField.areaHectares));
      setLocationNote(editingField.locationNote ?? '');
    } else {
      setName('');
      setSeason('dry');
      setVarietyId('sen-kra-ob');
      setCustomVarietyName('');
      setDurationDays(105);
      setPlantingDate(getTodayDateStr());
      setPlantingMethod('broadcast');
      setSoilType('alluvial');
      setAreaHectares('1.0');
      setLocationNote('');
    }
  }, [isOpen, editingField]);

  const handleSeasonChange = (nextSeason: RiceSeason) => {
    setSeason(nextSeason);
    const matching = RICE_VARIETIES.filter((v) => v.season === nextSeason);
    if (matching.length > 0 && varietyId !== 'custom') {
      setVarietyId(matching[0].id);
      setDurationDays(matching[0].durationDays);
    }
  };

  const handleVarietyChange = (nextId: string) => {
    setVarietyId(nextId);
    if (nextId !== 'custom') {
      const found = RICE_VARIETIES.find((v) => v.id === nextId);
      if (found) {
        setDurationDays(found.durationDays);
      }
    }
  };

  const selectedVarietyObj = useMemo(
    () => RICE_VARIETIES.find((v) => v.id === varietyId),
    [varietyId],
  );

  const previewHarvestDate = useMemo(() => {
    if (!plantingDate) return '—';
    return formatKhmerDate(addDaysToDateStr(plantingDate, durationDays));
  }, [plantingDate, durationDays]);

  const previewDaysOld = useMemo(() => {
    if (!plantingDate) return 0;
    return diffDaysFromToday(plantingDate);
  }, [plantingDate]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('សូមបំពេញឈ្មោះស្រែរបស់អ្នក។');
      return;
    }

    const resolvedVarietyName =
      varietyId === 'custom'
        ? customVarietyName.trim()
        : (selectedVarietyObj?.nameKh ?? 'ពូជស្រូវ');

    if (!resolvedVarietyName) {
      setErrorMsg('សូមបញ្ចូលឈ្មោះពូជស្រូវផ្ទាល់ខ្លួនរបស់អ្នក។');
      return;
    }

    if (!plantingDate) {
      setErrorMsg('សូមជ្រើសរើសថ្ងៃទីដាំ ឬព្រោះស្រូវ។');
      return;
    }

    const parsedArea = parseFloat(areaHectares);
    if (Number.isNaN(parsedArea) || parsedArea <= 0 || parsedArea > 500) {
      setErrorMsg('សូមបញ្ចូលទំហំផ្ទៃដីជាហិកតាឱ្យបានត្រឹមត្រូវ (ឧ. 0.5 ឬ 1.5)។');
      return;
    }

    const parsedDuration = Math.max(75, Math.min(180, Number(durationDays) || 105));

    const savedField: RiceField = {
      id: editingField ? editingField.id : `field-${Date.now()}`,
      name: trimmedName,
      season,
      varietyId,
      varietyName: resolvedVarietyName,
      durationDays: parsedDuration,
      plantingDate,
      plantingMethod,
      soilType,
      areaHectares: Math.round(parsedArea * 100) / 100,
      locationNote: locationNote.trim() || undefined,
      completedTaskIds: editingField ? editingField.completedTaskIds : [],
      createdAt: editingField ? editingField.createdAt : getTodayDateStr(),
    };

    onSave(savedField);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="field-modal-title"
    >
      <div className="w-full max-w-xl bg-white border border-[#E5E7E1] rounded-xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7E1]">
          <div className="flex items-center gap-2.5">
            <Sprout className="w-5 h-5 text-[#1B5E3A]" aria-hidden="true" />
            <h2 id="field-modal-title" className="text-lg font-semibold text-[#17211B]">
              {editingField ? 'កែប្រែព័ត៌មានស្រែ' : 'បន្ថែមស្រែថ្មីសម្រាប់តាមដាន'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="បិទផ្ទាំង"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-[#5C665E] hover:bg-[#F3F5F1] hover:text-[#17211B] transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMsg && (
            <div className="px-4 py-3 text-sm text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg">
              {errorMsg}
            </div>
          )}

          {/* Field Name */}
          <div>
            <label htmlFor="field-name-input" className="block text-sm font-medium text-[#17211B] mb-1.5">
              ឈ្មោះស្រែ <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="field-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ឧ. ស្រែបឹងវែង, ស្រែខាងលិចភូមិ, ស្រែក្បែរប្រឡាយ"
              className="w-full h-11 px-3.5 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] placeholder:text-[#8A948C] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
              required
            />
          </div>

          {/* Season Selection (Dry vs Wet) */}
          <div>
            <span className="block text-sm font-medium text-[#17211B] mb-1.5">
              ប្រភេទរដូវកាលដាំដុះ <span className="text-[#DC2626]">*</span>
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3F5F1] rounded-lg border border-[#E5E7E1]">
              {(['dry', 'wet'] as RiceSeason[]).map((s) => {
                const active = season === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSeasonChange(s)}
                    className={`h-10 px-4 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1B5E3A] text-white'
                        : 'text-[#4B554E] hover:text-[#17211B] hover:bg-white/60'
                    }`}
                  >
                    {SEASON_LABELS[s]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rice Variety */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="variety-select" className="block text-sm font-medium text-[#17211B] mb-1.5">
                ប្រភេទ ឬពូជស្រូវ <span className="text-[#DC2626]">*</span>
              </label>
              <select
                id="variety-select"
                value={varietyId}
                onChange={(e) => handleVarietyChange(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
              >
                {seasonVarieties.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.nameKh} ({v.durationDays} ថ្ងៃ)
                  </option>
                ))}
                <option value="custom">ពូជស្រូវផ្សេងទៀត (បំពេញខ្លួនឯង)</option>
              </select>
            </div>

            <div>
              <label htmlFor="duration-input" className="block text-sm font-medium text-[#17211B] mb-1.5">
                អាយុកាលស្រូវ (ថ្ងៃ)
              </label>
              <input
                id="duration-input"
                type="number"
                min={75}
                max={180}
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
              />
            </div>
          </div>

          {varietyId === 'custom' && (
            <div>
              <label htmlFor="custom-variety" className="block text-sm font-medium text-[#17211B] mb-1.5">
                ឈ្មោះពូជស្រូវផ្ទាល់ខ្លួន <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="custom-variety"
                type="text"
                value={customVarietyName}
                onChange={(e) => setCustomVarietyName(e.target.value)}
                placeholder="ឧ. នាងខុន, កង្រី, ស្រូវស្រង៉ែ..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A]"
              />
            </div>
          )}

          {selectedVarietyObj && (
            <p className="text-xs text-[#5C665E] leading-relaxed">
              លក្ខណៈពូជ៖ {selectedVarietyObj.characteristics} · ទិន្នផលមធ្យម៖{' '}
              <span className="font-mono tabular-nums text-[#17211B]">
                {selectedVarietyObj.yieldRangeTonsPerHa}
              </span>
            </p>
          )}

          {/* Planting Date & Area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="planting-date-input" className="block text-sm font-medium text-[#17211B] mb-1.5">
                ថ្ងៃទីដាំ / ព្រោះស្រូវ <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  id="planting-date-input"
                  type="date"
                  value={plantingDate}
                  onChange={(e) => setPlantingDate(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="area-input" className="block text-sm font-medium text-[#17211B] mb-1.5">
                ទំហំផ្ទៃដី (ហិកតា)
              </label>
              <input
                id="area-input"
                type="number"
                step="0.1"
                min="0.1"
                max="500"
                value={areaHectares}
                onChange={(e) => setAreaHectares(e.target.value)}
                className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
              />
            </div>
          </div>

          {/* Soil Type */}
          <div>
            <label htmlFor="soil-type-select" className="block text-sm font-medium text-[#17211B] mb-1.5">
              ប្រភេទដីស្រែ <span className="text-[#DC2626]">*</span>
            </label>
            <select
              id="soil-type-select"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value as SoilType)}
              className="w-full h-11 px-3 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
            >
              {SOIL_TYPES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.labelKh}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#5C665E] mt-1.5 leading-relaxed">
              ដំបូន្មានតាមប្រភេទដី៖ {SOIL_TYPES.find((s) => s.id === soilType)?.adviceKh}
            </p>
          </div>

          {/* Method & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-sm font-medium text-[#17211B] mb-1.5">វិធីដាំដុះ</span>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F3F5F1] rounded-lg border border-[#E5E7E1]">
                {(['broadcast', 'transplant'] as PlantingMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPlantingMethod(m)}
                    className={`h-9 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      plantingMethod === m
                        ? 'bg-white text-[#17211B] border border-[#D4D9D0]'
                        : 'text-[#5C665E] hover:text-[#17211B]'
                    }`}
                  >
                    {METHOD_LABELS[m]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="location-note" className="block text-sm font-medium text-[#17211B] mb-1.5">
                ទីតាំង ឬកំណត់សម្គាល់ (ស្រេចចិត្ត)
              </label>
              <input
                id="location-note"
                type="text"
                value={locationNote}
                onChange={(e) => setLocationNote(e.target.value)}
                placeholder="ឧ. ក្បែរប្រឡាយ, ដីល្បាយខ្សាច់"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] placeholder:text-[#8A948C] focus:outline-none focus:border-[#1B5E3A]"
              />
            </div>
          </div>

          {/* Live Harvest Date Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#F4F7F4] border border-[#DCE5DD] rounded-lg text-xs text-[#37483D]">
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
              ថ្ងៃប្រមូលផលរំពឹងទុក៖ <strong className="font-mono tabular-nums text-[#17211B]">{previewHarvestDate}</strong>
            </span>
            <span className="font-mono tabular-nums text-[#5C665E]">
              {previewDaysOld >= 0
                ? `អាយុបច្ចុប្បន្ន៖ ថ្ងៃទី ${previewDaysOld} / ${durationDays}`
                : `នឹងចាប់ផ្ដើមដាំក្នុង ${Math.abs(previewDaysOld)} ថ្ងៃទៀត`}
            </span>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E5E7E1]">
            <div>
              {editingField && onDelete && (
                confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(editingField.id);
                        onClose();
                      }}
                      className="h-10 px-3 text-xs font-medium text-white bg-[#DC2626] rounded-lg hover:bg-[#B91C1C] transition-colors whitespace-nowrap"
                    >
                      បញ្ជាក់ការលុប
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="h-10 px-3 text-xs font-medium text-[#5C665E] hover:text-[#17211B] whitespace-nowrap"
                    >
                      បោះបង់
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="h-10 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-4 h-4" />
                    លុបស្រែនេះ
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-10 px-4 text-sm font-medium text-[#4B554E] bg-white border border-[#D4D9D0] rounded-lg hover:bg-[#F3F5F1] transition-colors whitespace-nowrap"
              >
                បោះបង់
              </button>
              <button
                type="submit"
                className="h-10 px-5 text-sm font-medium text-white bg-[#1B5E3A] rounded-lg hover:bg-[#14492C] transition-colors whitespace-nowrap"
              >
                {editingField ? 'រក្សាទុកការកែប្រែ' : 'បង្កើតកាលវិភាគស្រែ'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
