/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarClock,
  Camera,
  KeyRound,
  Menu,
  Plus,
  Sprout,
  X,
} from 'lucide-react';
import type { AiInspectionRecord, NavSection, RiceField } from './types/rice';
import {
  SEASON_LABELS,
  buildFieldSchedule,
  computeFieldAlerts,
  createInitialSampleFields,
} from './data/riceKnowledge';
import { FieldModal } from './components/FieldModal';
import { OverviewView } from './components/OverviewView';
import { CareScheduleView } from './components/CareScheduleView';
import { AiDoctorView } from './components/AiDoctorView';
import { DiseaseGuideView } from './components/DiseaseGuideView';

const STORAGE_FIELDS_KEY = 'sraechhlat_fields_v1';
const STORAGE_HISTORY_KEY = 'sraechhlat_ai_history_v1';
const STORAGE_API_KEY = 'sraechhlat_gemini_api_key';

const NAV_ITEMS: { id: NavSection; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'ទិដ្ឋភាពទូទៅ និងដំណឹង', shortLabel: 'ទិដ្ឋភាពទូទៅ', icon: Bell },
  { id: 'schedule', label: 'តារាងថែទាំ និងដាក់ជី', shortLabel: 'ថែទាំ-ដាក់ជី', icon: CalendarClock },
  { id: 'ai-doctor', label: 'ពិនិត្យជំងឺដោយ AI', shortLabel: 'ពិនិត្យ AI', icon: Camera },
  { id: 'diseases', label: 'មគ្គុទ្ទេសក៍ជំងឺស្រូវ', shortLabel: 'ជំងឺស្រូវ', icon: BookOpen },
];

function loadInitialFields(): RiceField[] {
  try {
    const raw = localStorage.getItem(STORAGE_FIELDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as RiceField[];
    }
  } catch {
    // Ignore storage read errors
  }
  return createInitialSampleFields();
}

function loadInitialHistory(): AiInspectionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as AiInspectionRecord[];
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export default function App() {
  const [fields, setFields] = useState<RiceField[]>(loadInitialFields);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(
    () => loadInitialFields()[0]?.id ?? null,
  );
  const [activeNav, setActiveNav] = useState<NavSection>('overview');
  const [history, setHistory] = useState<AiInspectionRecord[]>(loadInitialHistory);
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string | null>(null);

  const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<RiceField | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_API_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [savedApiKey, setSavedApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_API_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FIELDS_KEY, JSON.stringify(fields));
    } catch {
      // Ignore quota errors
    }
  }, [fields]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
    } catch {
      // Ignore quota errors
    }
  }, [history]);

  const activeField = useMemo(
    () => fields.find((f) => f.id === selectedFieldId) ?? fields[0] ?? null,
    [fields, selectedFieldId],
  );

  const urgentAlertCount = useMemo(() => {
    const alerts = computeFieldAlerts(fields);
    return alerts.filter((a) => a.urgency === 'overdue' || a.urgency === 'urgent').length;
  }, [fields]);

  const handleSaveField = (saved: RiceField) => {
    setFields((prev) => {
      const exists = prev.some((f) => f.id === saved.id);
      if (exists) {
        return prev.map((f) => (f.id === saved.id ? saved : f));
      }
      return [saved, ...prev];
    });
    setSelectedFieldId(saved.id);
    setActiveNav('schedule');
  };

  const handleDeleteField = (fieldId: string) => {
    setFields((prev) => {
      const remaining = prev.filter((f) => f.id !== fieldId);
      if (selectedFieldId === fieldId) {
        setSelectedFieldId(remaining[0]?.id ?? null);
      }
      return remaining;
    });
  };

  const handleToggleTask = (fieldId: string, taskId: string) => {
    setFields((prev) =>
      prev.map((field) => {
        if (field.id !== fieldId) return field;
        const exists = field.completedTaskIds.includes(taskId);
        return {
          ...field,
          completedTaskIds: exists
            ? field.completedTaskIds.filter((id) => id !== taskId)
            : [...field.completedTaskIds, taskId],
        };
      }),
    );
  };

  const handleSaveInspection = (record: AiInspectionRecord) => {
    setHistory((prev) => [record, ...prev].slice(0, 20));
  };

  const handleDeleteInspection = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeNav)?.label ?? 'ទិដ្ឋភាពទូទៅ';

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Wordmark */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#E5E7E1] shrink-0">
        <button
          type="button"
          onClick={() => {
            setActiveNav('overview');
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center gap-2.5 text-lg font-bold text-[#17211B] tracking-tight whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1B5E3A] text-white flex items-center justify-center shrink-0">
            <Sprout className="w-5 h-5" aria-hidden="true" />
          </span>
          ស្រែឆ្លាត
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="បិទម៉ឺនុយ"
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[#5C665E] hover:bg-[#F3F5F1]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Workspace Navigation */}
      <nav className="p-3 space-y-1 border-b border-[#E5E7E1]" aria-label="ម៉ឺនុយចម្បង">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full h-10 px-3 rounded-lg flex items-center justify-between text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#EEF5F0] text-[#1B5E3A]'
                  : 'text-[#4B554E] hover:bg-[#F5F7F4] hover:text-[#17211B]'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'overview' && urgentAlertCount > 0 && (
                <span className="font-mono tabular-nums text-xs font-semibold text-[#D97706] shrink-0">
                  {urgentAlertCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Registered Fields Switcher */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <div className="px-2 pt-1 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#5C665E]">
            ស្រែរបស់ខ្ញុំ ({fields.length})
          </span>
          <button
            type="button"
            onClick={() => {
              setEditingField(null);
              setIsFieldModalOpen(true);
              setMobileMenuOpen(false);
            }}
            className="text-xs font-medium text-[#1B5E3A] hover:underline whitespace-nowrap"
          >
            + បន្ថែមស្រែ
          </button>
        </div>

        {fields.length === 0 ? (
          <p className="px-2 py-3 text-xs text-[#8A948C] leading-relaxed">
            មិនទាន់មានស្រែទេ។ ចុច «+ បន្ថែមស្រែ» ដើម្បីចាប់ផ្ដើមតាមដាន។
          </p>
        ) : (
          <div className="space-y-1">
            {fields.map((field) => {
              const sched = buildFieldSchedule(field);
              const isSelected = activeField?.id === field.id;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => {
                    setSelectedFieldId(field.id);
                    if (activeNav === 'diseases') {
                      setActiveNav('schedule');
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-white border-[#1B5E3A]/45 text-[#17211B]'
                      : 'bg-transparent border-transparent hover:bg-[#F5F7F4] text-[#37483D]'
                  }`}
                >
                  <div className="text-sm font-semibold truncate">{field.name}</div>
                  <div className="flex items-center justify-between text-[11px] text-[#5C665E] mt-0.5">
                    <span className="truncate">
                      {SEASON_LABELS[field.season]} · {field.varietyName}
                    </span>
                    <span className="font-mono tabular-nums shrink-0 ml-2">
                      ថ្ងៃ {Math.max(0, sched.daysAfterPlanting)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quiet Sidebar Footer */}
      <div className="p-4 border-t border-[#E5E7E1] text-[11px] text-[#6B766E] leading-relaxed">
        ផ្អែកតាមស្តង់ដារក្សេត្រសាស្ត្រស្រូវកម្ពុជា (ស្រូវប្រាំង និងស្រូវវស្សា)
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#17211B] flex">
      {/* Desktop Sidebar (260px fixed width) */}
      <aside className="hidden lg:block w-[264px] shrink-0 bg-white border-r border-[#E5E7E1] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] bg-white h-full border-r border-[#E5E7E1]">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen pb-16 lg:pb-0">
        {/* Top Header Bar (Strict SaaS Top Bar Contract: Breadcrumb on left + 2 concise actions on right) */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-xs border-b border-[#E5E7E1] px-4 md:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="បើកម៉ឺនុយ"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#17211B] hover:bg-[#F3F5F1] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="font-semibold text-[#17211B] whitespace-nowrap shrink-0">
                {currentNavLabel}
              </span>
              {activeField && (activeNav === 'overview' || activeNav === 'schedule') && (
                <>
                  <span className="text-[#B8C0B9] shrink-0" aria-hidden="true">/</span>
                  <span className="text-[#5C665E] truncate">{activeField.name}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setApiKeyInput(savedApiKey);
                setIsApiKeyModalOpen(true);
              }}
              title="កំណត់ Gemini API Key"
              aria-label="កំណត់ Gemini API Key"
              className={`w-10 h-10 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 ${
                savedApiKey
                  ? 'bg-[#EEF5F0] border-[#B7D5C2] text-[#1B5E3A] hover:bg-[#E1EFE6]'
                  : 'bg-white border-[#D4D9D0] text-[#4B554E] hover:bg-[#F3F5F1] hover:text-[#17211B]'
              }`}
            >
              <KeyRound className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setActiveNav('ai-doctor')}
              className="hidden sm:inline-flex h-10 px-4 items-center gap-2 text-xs font-medium text-[#17211B] bg-white border border-[#D4D9D0] hover:bg-[#F3F5F1] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Camera className="w-4 h-4 text-[#1B5E3A]" />
              ពិនិត្យរូបភាព AI
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingField(null);
                setIsFieldModalOpen(true);
              }}
              className="h-10 px-4 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              បន្ថែមស្រែថ្មី
            </button>
          </div>
        </header>

        {/* Active View Viewport */}
        <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 md:px-8 py-6 md:py-8">
          {activeNav === 'overview' && (
            <OverviewView
              fields={fields}
              selectedFieldId={activeField?.id ?? null}
              onSelectField={(id) => setSelectedFieldId(id)}
              onNavigate={setActiveNav}
              onOpenAddField={() => {
                setEditingField(null);
                setIsFieldModalOpen(true);
              }}
              onOpenEditField={(field) => {
                setEditingField(field);
                setIsFieldModalOpen(true);
              }}
              onToggleTask={handleToggleTask}
            />
          )}

          {activeNav === 'schedule' && (
            <CareScheduleView
              field={activeField}
              onToggleTask={handleToggleTask}
              onOpenEditField={(field) => {
                setEditingField(field);
                setIsFieldModalOpen(true);
              }}
              onOpenAddField={() => {
                setEditingField(null);
                setIsFieldModalOpen(true);
              }}
              onNavigate={setActiveNav}
              onSelectDisease={(id) => setSelectedDiseaseId(id)}
            />
          )}

          {activeNav === 'ai-doctor' && (
            <AiDoctorView
              fields={fields}
              selectedFieldId={activeField?.id ?? null}
              history={history}
              externalApiKey={savedApiKey}
              onOpenApiKeyModal={() => {
                setApiKeyInput(savedApiKey);
                setIsApiKeyModalOpen(true);
              }}
              onSaveInspection={handleSaveInspection}
              onDeleteInspection={handleDeleteInspection}
            />
          )}

          {activeNav === 'diseases' && (
            <DiseaseGuideView
              initialDiseaseId={selectedDiseaseId}
              onNavigate={setActiveNav}
            />
          )}
        </main>
      </div>

      {/* Compact Mobile Bottom Navigation (56px height, strictly within 15% mobile sticky cap) */}
      <nav
        aria-label="ម៉ឺនុយទូរសព្ទ"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-[#E5E7E1] grid grid-cols-4"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active ? 'text-[#1B5E3A]' : 'text-[#5C665E]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span className="truncate max-w-full px-1">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Add / Edit Field Modal */}
      <FieldModal
        isOpen={isFieldModalOpen}
        editingField={editingField}
        onClose={() => {
          setIsFieldModalOpen(false);
          setEditingField(null);
        }}
        onSave={handleSaveField}
        onDelete={handleDeleteField}
      />

      {/* Compact Gemini API Key Modal */}
      {isApiKeyModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apikey-modal-title"
        >
          <div className="w-full max-w-md bg-white border border-[#E5E7E1] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5E7E1] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                <h2 id="apikey-modal-title" className="text-base font-semibold text-[#17211B]">
                  កំណត់ Gemini API Key
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsApiKeyModalOpen(false)}
                aria-label="បិទ"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#5C665E] hover:bg-[#F3F5F1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const cleaned = apiKeyInput.trim();
                try {
                  if (cleaned) {
                    localStorage.setItem(STORAGE_API_KEY, cleaned);
                  } else {
                    localStorage.removeItem(STORAGE_API_KEY);
                  }
                } catch {
                  // ignore
                }
                setSavedApiKey(cleaned);
                setIsApiKeyModalOpen(false);
              }}
              className="p-5 space-y-4"
            >
              <div>
                <label htmlFor="topbar-api-key-input" className="block text-xs font-medium text-[#17211B] mb-1.5">
                  បិទភ្ជាប់ Gemini API Key របស់អ្នក (សម្រាប់ពិនិត្យរូបភាពដោយ AI)
                </label>
                <input
                  id="topbar-api-key-input"
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIza..."
                  className="w-full h-11 px-3.5 text-sm font-mono bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15"
                />
                <p className="text-[11px] text-[#5C665E] mt-1.5 leading-relaxed">
                  អ្នកអាចយក Key ឥតគិតថ្លៃពី Google AI Studio។ Key នឹងត្រូវរក្សាទុកក្នុង Browser របស់អ្នកផ្ទាល់។
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E7E1]">
                <button
                  type="button"
                  onClick={() => setIsApiKeyModalOpen(false)}
                  className="h-10 px-4 text-xs font-medium text-[#4B554E] bg-white border border-[#D4D9D0] rounded-lg hover:bg-[#F3F5F1]"
                >
                  បោះបង់
                </button>
                <button
                  type="submit"
                  className="h-10 px-4 text-xs font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-lg"
                >
                  រក្សាទុក
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
