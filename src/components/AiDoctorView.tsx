import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Droplets,
  FlaskConical,
  History,
  ImagePlus,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { AiDiagnosisResult, AiInspectionRecord, RiceField } from '../types/rice';
import {
  APP_IMAGES,
  METHOD_LABELS,
  SEASON_LABELS,
  SOIL_TYPE_LABELS,
  buildFieldSchedule,
  formatKhmerDate,
} from '../data/riceKnowledge';

interface AiDoctorViewProps {
  fields: RiceField[];
  selectedFieldId: string | null;
  history: AiInspectionRecord[];
  externalApiKey?: string;
  onOpenApiKeyModal?: () => void;
  onSaveInspection: (record: AiInspectionRecord) => void;
  onDeleteInspection: (id: string) => void;
}

async function compressImageToJpeg(
  sourceDataUrl: string,
  maxDim: number,
  quality: number,
): Promise<{ dataUrl: string; base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const base64 = dataUrl.split(',')[1] ?? '';
      resolve({ dataUrl, base64, mimeType: 'image/jpeg' });
    };
    img.onerror = () => reject(new Error('មិនអាចអានឯកសាររូបភាពបានទេ'));
    img.src = sourceDataUrl;
  });
}

const STATIC_API_KEY_STORAGE = 'sraechhlat_gemini_api_key';

function isStaticHosting(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.endsWith('github.io');
}

async function analyzeDirectlyWithGeminiRest(params: {
  apiKey: string;
  imageBase64: string;
  mimeType: string;
  farmerNotes: string;
  fieldContext?: {
    fieldName?: string;
    seasonLabel?: string;
    varietyName?: string;
    daysAfterPlanting?: number;
    totalDays?: number;
    growthStageName?: string;
    areaHectares?: number;
    plantingMethod?: string;
    soilTypeLabel?: string;
  };
}): Promise<AiDiagnosisResult> {
  const ctx = params.fieldContext;
  const contextLines: string[] = [];
  if (ctx) {
    if (ctx.fieldName) contextLines.push(`- ឈ្មោះស្រែ៖ ${ctx.fieldName}`);
    if (ctx.seasonLabel) contextLines.push(`- រដូវកាល៖ ${ctx.seasonLabel}`);
    if (ctx.varietyName) contextLines.push(`- ពូជស្រូវ៖ ${ctx.varietyName}`);
    if (typeof ctx.daysAfterPlanting === 'number' && typeof ctx.totalDays === 'number') {
      contextLines.push(`- អាយុស្រូវ៖ ថ្ងៃទី ${ctx.daysAfterPlanting} ក្នុងចំណោម ${ctx.totalDays} ថ្ងៃ`);
    }
    if (ctx.growthStageName) contextLines.push(`- ដំណាក់កាលលូតលាស់៖ ${ctx.growthStageName}`);
    if (typeof ctx.areaHectares === 'number') contextLines.push(`- ផ្ទៃដី៖ ${ctx.areaHectares} ហិកតា`);
    if (ctx.plantingMethod) contextLines.push(`- វិធីដាំ៖ ${ctx.plantingMethod}`);
    if (ctx.soilTypeLabel) contextLines.push(`- ប្រភេទដី៖ ${ctx.soilTypeLabel}`);
  }

  const promptText = [
    'សូមពិនិត្យរូបភាពដំណាំស្រូវនេះយ៉ាងលម្អិត ក្នុងនាមជាអ្នកជំនាញក្សេត្រសាស្ត្រស្រូវនៅកម្ពុជា។',
    contextLines.length > 0 ? `ព័ត៌មានស្រែរបស់កសិករ៖\n${contextLines.join('\n')}` : '',
    params.farmerNotes ? `កំណត់សម្គាល់បន្ថែមពីកសិករ៖ "${params.farmerNotes}"` : '',
    'សូមឆ្លើយជាភាសាខ្មែរធម្មជាតិ ងាយយល់សម្រាប់កសិករ។',
  ]
    .filter(Boolean)
    .join('\n\n');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(params.apiKey.trim())}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: 'You are a senior Cambodian rice agronomy and plant pathology specialist helping smallholder farmers care for dry-season and wet-season rice. Always respond strictly in clear, practical Khmer matching the JSON schema.',
          },
        ],
      },
      contents: [
        {
          parts: [
            { inlineData: { mimeType: params.mimeType, data: params.imageBase64 } },
            { text: promptText },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            isRicePlant: { type: 'BOOLEAN' },
            healthStatus: { type: 'STRING' },
            statusLabelKh: { type: 'STRING' },
            detectedIssue: { type: 'STRING' },
            scientificName: { type: 'STRING' },
            confidence: { type: 'STRING' },
            summary: { type: 'STRING' },
            symptomsObserved: { type: 'ARRAY', items: { type: 'STRING' } },
            cropNeedsNow: { type: 'ARRAY', items: { type: 'STRING' } },
            fertilizerAdvice: { type: 'STRING' },
            treatmentSteps: { type: 'ARRAY', items: { type: 'STRING' } },
            preventionTips: { type: 'ARRAY', items: { type: 'STRING' } },
          },
          required: [
            'isRicePlant',
            'healthStatus',
            'statusLabelKh',
            'detectedIssue',
            'scientificName',
            'confidence',
            'summary',
            'symptomsObserved',
            'cropNeedsNow',
            'fertilizerAdvice',
            'treatmentSteps',
            'preventionTips',
          ],
        },
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const errMsg = data?.error?.message || 'មិនអាចភ្ជាប់ទៅ Gemini API បានទេ។ សូមពិនិត្យ API Key របស់អ្នក។';
    throw new Error(errMsg);
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  if (!text) {
    throw new Error('ប្រព័ន្ធ AI មិនបានផ្ដល់ចម្លើយទេ។ សូមព្យាយាមម្ដងទៀត។');
  }
  const parsed = JSON.parse(text) as AiDiagnosisResult;
  if (!['healthy', 'warning', 'critical'].includes(parsed.healthStatus)) {
    parsed.healthStatus = 'warning';
  }
  return parsed;
}

export function AiDoctorView({
  fields,
  selectedFieldId,
  history,
  externalApiKey,
  onOpenApiKeyModal,
  onSaveInspection,
  onDeleteInspection,
}: AiDoctorViewProps) {
  const [contextFieldId, setContextFieldId] = useState<string>(selectedFieldId ?? fields[0]?.id ?? '');
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [farmerNotes, setFarmerNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeResult, setActiveResult] = useState<AiDiagnosisResult | null>(null);
  const [activeRecordMeta, setActiveRecordMeta] = useState<{
    fieldName?: string;
    createdAt?: string;
  } | null>(null);
  const [needsStaticKey, setNeedsStaticKey] = useState<boolean>(() => isStaticHosting());
  const [staticApiKey, setStaticApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STATIC_API_KEY_STORAGE) ?? '';
    } catch {
      return '';
    }
  });
  const [keySavedToast, setKeySavedToast] = useState(false);

  // Live Camera state
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (typeof externalApiKey === 'string') {
      setStaticApiKey(externalApiKey);
    }
  }, [externalApiKey]);

  useEffect(() => {
    if (selectedFieldId && fields.some((f) => f.id === selectedFieldId)) {
      setContextFieldId(selectedFieldId);
    }
  }, [selectedFieldId, fields]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const selectedField = useMemo(
    () => fields.find((f) => f.id === contextFieldId) ?? null,
    [fields, contextFieldId],
  );

  const selectedFieldSchedule = useMemo(
    () => (selectedField ? buildFieldSchedule(selectedField) : null),
    [selectedField],
  );

  const handleOpenLiveCamera = async () => {
    setCameraError('');
    setErrorMsg('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        'មិនអាចបើកកាមេរ៉ាផ្ទាល់បានទេ (ប្រហែលមិនទាន់អនុញ្ញាតសិទ្ធិកាមេរ៉ា)។ អ្នកអាចជ្រើសរើសរូបភាពពីឧបករណ៍ជំនួសវិញ។',
      );
    }
  };

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setPreviewDataUrl(dataUrl);
    setActiveResult(null);
    setErrorMsg('');
    stopCamera();
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setCameraError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewDataUrl(reader.result);
        setActiveResult(null);
        stopCamera();
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleLoadSampleBlastPhoto = async () => {
    setErrorMsg('');
    setCameraError('');
    stopCamera();
    try {
      const res = await fetch(APP_IMAGES.diseaseBlast);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewDataUrl(reader.result);
          setActiveResult(null);
          setFarmerNotes('សង្កេតឃើញស្លឹកស្រូវមានស្នាមអុចពណ៌ត្នោត កណ្ដាលប្រផេះនៅពេលព្រឹក។');
        }
      };
      reader.readAsDataURL(blob);
    } catch {
      setErrorMsg('មិនអាចផ្ទុករូបភាពគំរូបានទេ។');
    }
  };

  const handleAnalyze = async () => {
    if (!previewDataUrl) {
      setErrorMsg('សូមថតរូប ឬជ្រើសរើសរូបភាពដំណាំស្រូវជាមុនសិន។');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg('');

    try {
      const compressed = await compressImageToJpeg(previewDataUrl, 1200, 0.85);
      const thumb = await compressImageToJpeg(previewDataUrl, 320, 0.72);

      const fieldContext =
        selectedField && selectedFieldSchedule
          ? {
              fieldName: selectedField.name,
              seasonLabel: SEASON_LABELS[selectedField.season],
              varietyName: selectedField.varietyName,
              daysAfterPlanting: selectedFieldSchedule.daysAfterPlanting,
              totalDays: selectedFieldSchedule.totalDays,
              growthStageName: selectedFieldSchedule.currentStage.nameKh,
              areaHectares: selectedField.areaHectares,
              plantingMethod: METHOD_LABELS[selectedField.plantingMethod],
              soilTypeLabel: selectedField.soilType ? SOIL_TYPE_LABELS[selectedField.soilType] : undefined,
            }
          : undefined;

      let diagnosis: AiDiagnosisResult;

      if (isStaticHosting()) {
        if (!staticApiKey.trim()) {
          setNeedsStaticKey(true);
          onOpenApiKeyModal?.();
          throw new Error('សូមចុចរូបសោនៅរបាខាងលើ ដើម្បីបញ្ចូល Gemini API Key ជាមុនសិន។');
        }
        diagnosis = await analyzeDirectlyWithGeminiRest({
          apiKey: staticApiKey,
          imageBase64: compressed.base64,
          mimeType: compressed.mimeType,
          farmerNotes: farmerNotes.trim(),
          fieldContext,
        });
      } else {
        const response = await fetch('/api/analyze-crop', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: compressed.base64,
            mimeType: compressed.mimeType,
            farmerNotes: farmerNotes.trim(),
            fieldContext,
          }),
        });

        if (response.status === 404 || response.status === 405) {
          setNeedsStaticKey(true);
          if (!staticApiKey.trim()) {
            throw new Error('សូមបញ្ចូល Gemini API Key នៅខាងលើជាមុនសិន ដើម្បីប្រើមុខងារ AI លើទំព័រ Static។');
          }
          diagnosis = await analyzeDirectlyWithGeminiRest({
            apiKey: staticApiKey,
            imageBase64: compressed.base64,
            mimeType: compressed.mimeType,
            farmerNotes: farmerNotes.trim(),
            fieldContext,
          });
        } else {
          const data = await response.json();
          if (!response.ok || !data.result) {
            throw new Error(data.error || 'មិនអាចវិភាគរូបភាពបានទេ។ សូមព្យាយាមម្ដងទៀត។');
          }
          diagnosis = data.result as AiDiagnosisResult;
        }
      }

      const nowIso = new Date().toISOString();

      setActiveResult(diagnosis);
      setActiveRecordMeta({
        fieldName: selectedField?.name,
        createdAt: nowIso,
      });

      const newRecord: AiInspectionRecord = {
        id: `inspect-${Date.now()}`,
        createdAt: nowIso,
        fieldId: selectedField?.id,
        fieldName: selectedField?.name,
        season: selectedField?.season,
        varietyName: selectedField?.varietyName,
        daysAfterPlanting: selectedFieldSchedule?.daysAfterPlanting,
        farmerNotes: farmerNotes.trim() || undefined,
        thumbnailDataUrl: thumb.dataUrl,
        result: diagnosis,
      };

      onSaveInspection(newRecord);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'មានបញ្ហាក្នុងការភ្ជាប់ទៅសេវា AI។';
      setErrorMsg(msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleOpenHistoryRecord = (record: AiInspectionRecord) => {
    stopCamera();
    setPreviewDataUrl(record.thumbnailDataUrl);
    setActiveResult(record.result);
    setFarmerNotes(record.farmerNotes ?? '');
    setActiveRecordMeta({
      fieldName: record.fieldName,
      createdAt: record.createdAt,
    });
    setErrorMsg('');
  };

  const renderStatusHeader = (res: AiDiagnosisResult) => {
    if (res.healthStatus === 'healthy') {
      return (
        <div className="flex items-center gap-2 text-[#16A34A] text-sm font-semibold">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{res.statusLabelKh || 'ដំណាំមានសុខភាពល្អ'}</span>
        </div>
      );
    }
    if (res.healthStatus === 'critical') {
      return (
        <div className="flex items-center gap-2 text-[#DC2626] text-sm font-semibold">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{res.statusLabelKh || 'ត្រូវព្យាបាលបន្ទាន់'}</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 text-[#D97706] text-sm font-semibold">
        <AlertTriangle className="w-5 h-5 shrink-0" />
        <span>{res.statusLabelKh || 'ត្រូវយកចិត្តទុកដាក់'}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#17211B]">
            ថតរូបដំណាំស្រូវ ឱ្យ AI ពិនិត្យ និងផ្ដល់ការណែនាំ
          </h1>
          <p className="text-sm text-[#5C665E] mt-1">
            ថតរូបស្លឹក ដើម គល់ ឬកួរស្រូវឱ្យច្បាស់នៅកន្លែងមានពន្លឺថ្ងៃ ដើម្បីឱ្យ AI ជួយរកជំងឺ សត្វល្អិត កង្វះជី និងណែនាំវិធីថែទាំជាក់ស្ដែង។
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadSampleBlastPhoto}
          className="h-10 px-4 inline-flex items-center gap-2 text-xs font-medium text-[#1B5E3A] bg-[#F1F6F3] hover:bg-[#E4EFE8] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          សាកល្បងរូបស្លឹកស្រូវគំរូ
        </button>
      </section>

      {/* Main 2-Column Workspace: Upload/Camera on Left, AI Diagnosis Report on Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Cols: Camera / Photo Upload & Field Context */}
        <div className="lg:col-span-5 bg-white border border-[#E5E7E1] rounded-xl p-6 space-y-5">
          {/* Select Field Context */}
          <div>
            <label htmlFor="ai-field-select" className="block text-sm font-medium text-[#17211B] mb-1.5">
              ជ្រើសរើសស្រែដែលត្រូវពិនិត្យ (ជួយឱ្យ AI វិភាគកាន់តែច្បាស់)
            </label>
            <select
              id="ai-field-select"
              value={contextFieldId}
              onChange={(e) => setContextFieldId(e.target.value)}
              className="w-full h-11 px-3 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] focus:outline-none focus:border-[#1B5E3A]"
            >
              <option value="">មិនបញ្ជាក់ស្រែ (ពិនិត្យតែរូបភាព)</option>
              {fields.map((f) => {
                const sched = buildFieldSchedule(f);
                return (
                  <option key={f.id} value={f.id}>
                    {f.name} — {SEASON_LABELS[f.season]} · {f.varietyName} (ថ្ងៃទី {Math.max(0, sched.daysAfterPlanting)})
                  </option>
                );
              })}
            </select>
            {selectedField && selectedFieldSchedule && (
              <p className="text-xs text-[#5C665E] mt-1.5 font-mono tabular-nums">
                ដំណាក់កាល៖ {selectedFieldSchedule.currentStage.shortNameKh} · ថ្ងៃទី{' '}
                {Math.max(0, selectedFieldSchedule.daysAfterPlanting)} / {selectedFieldSchedule.totalDays}
              </p>
            )}
          </div>

          {/* Photo Capture / Preview Viewport */}
          <div className="space-y-3">
            {/* Gallery / File Picker input (no capture attribute so mobile opens Gallery) */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelected}
              className="hidden"
            />
            {/* Native Camera fallback input */}
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelected}
              className="hidden"
            />

            {cameraOpen ? (
              <div className="relative rounded-xl overflow-hidden bg-[#0F1712] border border-[#D4D9D0] aspect-[4/3]">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="h-11 px-5 inline-flex items-center gap-2 text-sm font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Camera className="w-4 h-4" />
                    ថតរូបឥឡូវនេះ
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="h-11 px-4 inline-flex items-center gap-1.5 text-sm font-medium text-white bg-white/15 hover:bg-white/25 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <X className="w-4 h-4" />
                    បិទកាមេរ៉ា
                  </button>
                </div>
              </div>
            ) : previewDataUrl ? (
              <div className="relative rounded-xl overflow-hidden border border-[#D4D9D0] bg-[#F3F5F1] aspect-[4/3]">
                <img
                  src={previewDataUrl}
                  alt="រូបភាពដំណាំស្រូវដែលបានជ្រើសរើស"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDataUrl(null);
                    setActiveResult(null);
                    setErrorMsg('');
                  }}
                  aria-label="លុបរូបភាព"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/65 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#C5CCC4] bg-[#FAFBF9] aspect-[4/3] flex flex-col items-center justify-center p-6 text-center">
                <Camera className="w-10 h-10 text-[#1B5E3A] mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#17211B]">
                  ថតរូប ឬជ្រើសរើសរូបភាពស្លឹក/ដើមស្រូវ
                </p>
                <p className="text-xs text-[#5C665E] mt-1 max-w-xs leading-relaxed">
                  គួរថតជិតស្លឹក ឬគល់ស្រូវដែលមានស្នាមអុច លឿង ឬសត្វល្អិត នៅកន្លែងភ្លឺច្បាស់
                </p>
              </div>
            )}

            {cameraError && (
              <p className="text-xs text-[#D97706] leading-relaxed">{cameraError}</p>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleOpenLiveCamera}
                className="h-11 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium text-[#17211B] bg-white border border-[#D4D9D0] hover:bg-[#F3F5F1] rounded-lg transition-colors whitespace-nowrap"
              >
                <Camera className="w-4 h-4 text-[#1B5E3A]" />
                បើកកាមេរ៉ាថត
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-11 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium text-[#17211B] bg-white border border-[#D4D9D0] hover:bg-[#F3F5F1] rounded-lg transition-colors whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4 text-[#1B5E3A]" />
                ជ្រើសពី Gallery / ឧបករណ៍
              </button>
            </div>
          </div>

          {/* Optional Farmer Notes */}
          <div>
            <label htmlFor="farmer-notes" className="block text-sm font-medium text-[#17211B] mb-1.5">
              ពិពណ៌នាអាការៈបន្ថែម (ស្រេចចិត្ត)
            </label>
            <textarea
              id="farmer-notes"
              rows={3}
              value={farmerNotes}
              onChange={(e) => setFarmerNotes(e.target.value)}
              placeholder="ឧ. ទើបតែបាចជីអ៊ុយរ៉េបាន ៤ ថ្ងៃ ស្រាប់តែឃើញចុងស្លឹកលឿង និងមានស្នាមអុច..."
              className="w-full p-3 text-sm bg-white border border-[#D4D9D0] rounded-lg text-[#17211B] placeholder:text-[#8A948C] focus:outline-none focus:border-[#1B5E3A] focus:ring-2 focus:ring-[#1B5E3A]/15 resize-none"
            />
          </div>

          {needsStaticKey && (
            <div className="p-3.5 bg-[#FAFBF9] border border-[#D4D9D0] rounded-lg space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="static-gemini-key" className="text-xs font-semibold text-[#17211B] flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#1B5E3A]" />
                  Gemini API Key (សម្រាប់ប្រើលើ GitHub Pages)
                </label>
                {keySavedToast && (
                  <span className="text-[11px] font-medium text-[#16A34A]">បានរក្សាទុក</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="static-gemini-key"
                  type="password"
                  value={staticApiKey}
                  onChange={(e) => setStaticApiKey(e.target.value)}
                  placeholder="បិទភ្ជាប់ AIza... នៅទីនេះ"
                  className="flex-1 h-9 px-3 text-xs font-mono bg-white border border-[#D4D9D0] rounded-md text-[#17211B] focus:outline-none focus:border-[#1B5E3A]"
                />
                <button
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem(STATIC_API_KEY_STORAGE, staticApiKey.trim());
                      setKeySavedToast(true);
                      setTimeout(() => setKeySavedToast(false), 2000);
                    } catch {
                      // ignore
                    }
                  }}
                  className="h-9 px-3 text-xs font-medium text-white bg-[#1B5E3A] hover:bg-[#14492C] rounded-md transition-colors whitespace-nowrap"
                >
                  រក្សាទុក
                </button>
              </div>
              <p className="text-[11px] text-[#5C665E]">
                ទទួលបាន Key ឥតគិតថ្លៃពី Google AI Studio ហើយវានឹងរក្សាទុកក្នុង Browser របស់អ្នកផ្ទាល់។
              </p>
            </div>
          )}

          {errorMsg && (
            <div className="px-4 py-3 text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg leading-relaxed">
              {errorMsg}
            </div>
          )}

          {/* Primary Analyze CTA */}
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={isAnalyzing || !previewDataUrl}
            className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#1B5E3A] hover:bg-[#14492C] disabled:bg-[#9FB5A8] disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                កំពុងវិភាគរូបភាពដំណាំស្រូវ...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                វិភាគរូបភាព និងផ្ដល់ការណែនាំដោយ AI
              </>
            )}
          </button>
        </div>

        {/* Right 7 Cols: Structured Khmer AI Diagnostic Report */}
        <div className="lg:col-span-7 bg-white border border-[#E5E7E1] rounded-xl min-h-[420px]">
          {isAnalyzing ? (
            <div className="p-8 space-y-5">
              <div className="flex items-center gap-3 text-sm font-medium text-[#1B5E3A]">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>អ្នកជំនាញ AI កំពុងពិនិត្យស្លឹក រោគសញ្ញា និងគណនាវិធីថែទាំសម្រាប់ស្រែរបស់អ្នក...</span>
              </div>
              <div className="space-y-3 animate-pulse">
                <div className="h-6 bg-[#EEF1EC] rounded w-2/3" />
                <div className="h-4 bg-[#EEF1EC] rounded w-full" />
                <div className="h-4 bg-[#EEF1EC] rounded w-5/6" />
                <div className="h-24 bg-[#F5F7F4] rounded-lg w-full mt-4" />
                <div className="h-24 bg-[#F5F7F4] rounded-lg w-full" />
              </div>
            </div>
          ) : !activeResult ? (
            <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center h-full min-h-[420px]">
              <div className="w-24 h-24 rounded-xl overflow-hidden border border-[#E5E7E1] mb-5">
                <img
                  src={APP_IMAGES.harvestGolden}
                  alt="កួរស្រូវទុំពណ៌មាស"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-lg font-semibold text-[#17211B] mb-2">
                លទ្ធផលវិភាគ និងដំបូន្មានកសិកម្មនឹងបង្ហាញនៅទីនេះ
              </h2>
              <p className="text-sm text-[#5C665E] max-w-md leading-relaxed">
                បន្ទាប់ពីអ្នកថតរូប ឬជ្រើសរើសរូបភាពដំណាំស្រូវ ហើយចុច «វិភាគរូបភាព» ប្រព័ន្ធ AI នឹងប្រាប់អ្នកយ៉ាងច្បាស់ពី៖
              </p>
              <ul className="mt-4 text-xs text-[#37483D] space-y-1.5 text-left">
                <li>១. ប្រភេទជំងឺ សត្វល្អិត ឬកង្វះសារធាតុចិញ្ចឹមដែលឃើញលើរូបភាព</li>
                <li>២. តម្រូវការទឹក និងការកែសម្រួលការដាក់ជីភ្លាមៗ</li>
                <li>៣. ជំហានព្យាបាល និងវិធីការពារកុំឱ្យរីករាលដាលពេញស្រែ</li>
              </ul>
            </div>
          ) : (
            <div className="divide-y divide-[#ECEEE8]">
              {/* Top Diagnosis Header */}
              <div className="p-6 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {renderStatusHeader(activeResult)}
                  <div className="text-xs text-[#5C665E] font-mono tabular-nums">
                    កម្រិតទំនុកចិត្ត៖ {activeResult.confidence}
                    {activeRecordMeta?.fieldName ? ` · ${activeRecordMeta.fieldName}` : ''}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#17211B]">{activeResult.detectedIssue}</h2>
                  {activeResult.scientificName && (
                    <p className="text-xs text-[#5C665E] mt-0.5 italic">{activeResult.scientificName}</p>
                  )}
                </div>

                <p className="text-sm text-[#37483D] leading-relaxed">{activeResult.summary}</p>
              </div>

              {/* Symptoms Observed */}
              {activeResult.symptomsObserved.length > 0 && (
                <div className="p-6 space-y-2">
                  <h3 className="text-sm font-semibold text-[#17211B]">រោគសញ្ញាដែលសង្កេតឃើញក្នុងរូបភាព</h3>
                  <ul className="space-y-1.5 text-sm text-[#37483D] list-disc pl-5">
                    {activeResult.symptomsObserved.map((sym, i) => (
                      <li key={i} className="leading-relaxed">
                        {sym}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Crop Needs & Fertilizer Advice */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#17211B]">
                    <Droplets className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                    <h3>ដំណាំត្រូវការអ្វីភ្លាមៗ?</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#37483D] list-disc pl-5">
                    {activeResult.cropNeedsNow.map((need, i) => (
                      <li key={i} className="leading-relaxed">
                        {need}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#17211B]">
                    <FlaskConical className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                    <h3>ការណែនាំអំពីការដាក់ជី</h3>
                  </div>
                  <p className="text-sm text-[#37483D] leading-relaxed">
                    {activeResult.fertilizerAdvice}
                  </p>
                </div>
              </div>

              {/* Step-by-step Treatment */}
              <div className="p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#17211B]">
                  វិធីព្យាបាល និងសកម្មភាពត្រូវអនុវត្តជាជំហានៗ
                </h3>
                <ol className="space-y-2 text-sm text-[#17211B]">
                  {activeResult.treatmentSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#1B5E3A] mt-0.5 shrink-0">
                        ០{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Prevention Tips */}
              {activeResult.preventionTips.length > 0 && (
                <div className="p-6 space-y-2 bg-[#FAFBF9] rounded-b-xl">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#17211B]">
                    <ShieldCheck className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
                    <h3>វិធីការពារសម្រាប់ដំណាក់កាលបន្ទាប់</h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#4B554E] list-disc pl-5">
                    {activeResult.preventionTips.map((tip, i) => (
                      <li key={i} className="leading-relaxed">
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Saved AI Inspection History */}
      <section className="bg-white border border-[#E5E7E1] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7E1] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#1B5E3A]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#17211B]">
              ប្រវត្តិការពិនិត្យរូបភាពដោយ AI ({history.length})
            </h2>
          </div>
          {activeResult && (
            <button
              type="button"
              onClick={() => {
                setPreviewDataUrl(null);
                setActiveResult(null);
                setFarmerNotes('');
              }}
              className="text-xs font-medium text-[#1B5E3A] inline-flex items-center gap-1 hover:underline"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              ពិនិត្យរូបភាពថ្មី
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-[#5C665E]">
            មិនទាន់មានប្រវត្តិពិនិត្យរូបភាពទេ។ រាល់ការវិភាគដោយ AI នឹងត្រូវបានរក្សាទុកនៅទីនេះសម្រាប់តាមដានបន្ត។
          </div>
        ) : (
          <div className="divide-y divide-[#ECEEE8]">
            {history.map((item) => {
              const dateOnly = item.createdAt.slice(0, 10);
              const statusColor =
                item.result.healthStatus === 'healthy'
                  ? 'text-[#16A34A]'
                  : item.result.healthStatus === 'critical'
                    ? 'text-[#DC2626]'
                    : 'text-[#D97706]';

              return (
                <div
                  key={item.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBF9] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenHistoryRecord(item)}
                    className="flex items-center gap-4 text-left min-w-0 flex-1"
                  >
                    <img
                      src={item.thumbnailDataUrl}
                      alt={item.result.detectedIssue}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-lg object-cover border border-[#E5E7E1] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs">
                        <span className={`font-semibold ${statusColor}`}>
                          {item.result.statusLabelKh}
                        </span>
                        <span className="text-[#B8C0B9]" aria-hidden="true">·</span>
                        <span className="text-[#5C665E] font-mono tabular-nums">
                          {formatKhmerDate(dateOnly)}
                        </span>
                        {item.fieldName && (
                          <>
                            <span className="text-[#B8C0B9]" aria-hidden="true">·</span>
                            <span className="text-[#37483D]">{item.fieldName}</span>
                          </>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-[#17211B] truncate mt-0.5">
                        {item.result.detectedIssue}
                      </p>
                      <p className="text-xs text-[#5C665E] truncate">{item.result.summary}</p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenHistoryRecord(item)}
                      className="h-9 px-3 text-xs font-medium text-[#1B5E3A] hover:bg-[#F1F6F3] rounded-lg transition-colors whitespace-nowrap"
                    >
                      មើលលម្អិត
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteInspection(item.id)}
                      aria-label="លុបប្រវត្តិនេះ"
                      className="w-9 h-9 flex items-center justify-center text-[#8A948C] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
