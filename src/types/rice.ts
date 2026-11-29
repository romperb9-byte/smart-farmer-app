export type RiceSeason = 'dry' | 'wet';

export type PlantingMethod = 'broadcast' | 'transplant';

export type SoilType = 'alluvial' | 'clay' | 'sandy-loam' | 'sandy' | 'acid-sulfate';

export type NavSection = 'overview' | 'schedule' | 'ai-doctor' | 'diseases';

export interface RiceVariety {
  id: string;
  nameKh: string;
  nameEn: string;
  season: RiceSeason;
  durationDays: number;
  yieldRangeTonsPerHa: string;
  characteristics: string;
}

export interface RiceField {
  id: string;
  name: string;
  season: RiceSeason;
  varietyId: string;
  varietyName: string;
  durationDays: number;
  plantingDate: string; // YYYY-MM-DD
  plantingMethod: PlantingMethod;
  soilType?: SoilType;
  areaHectares: number;
  locationNote?: string;
  completedTaskIds: string[];
  createdAt: string;
}

export interface FertilizerItem {
  id: string;
  formula: string;
  nameKh: string;
  kgPerHa: number;
  purpose: string;
  applicationTip: string;
}

export interface CareTask {
  id: string;
  stageId: string;
  dayDue: number;
  dueDateStr: string;
  title: string;
  category: 'fertilizer' | 'water' | 'pest' | 'care' | 'harvest';
  description: string;
  priority: 'high' | 'medium';
}

export interface GrowthStagePlan {
  id: string;
  order: number;
  nameKh: string;
  shortNameKh: string;
  startDay: number;
  endDay: number;
  startDateStr: string;
  endDateStr: string;
  waterLevelKh: string;
  cropNeeds: string[];
  fertilizerTitle: string;
  fertilizers: FertilizerItem[];
  tasks: CareTask[];
  diseaseIds: string[];
  stageSummary: string;
}

export interface FieldSchedule {
  daysAfterPlanting: number;
  totalDays: number;
  daysRemaining: number;
  progressPercent: number;
  harvestDateStr: string;
  status: 'upcoming' | 'growing' | 'harvest_ready' | 'completed';
  currentStage: GrowthStagePlan;
  stages: GrowthStagePlan[];
  allTasks: CareTask[];
}

export interface FieldAlert {
  id: string;
  fieldId: string;
  fieldName: string;
  season: RiceSeason;
  taskId?: string;
  urgency: 'overdue' | 'urgent' | 'upcoming' | 'watch';
  category: 'fertilizer' | 'water' | 'pest' | 'care' | 'harvest';
  title: string;
  detail: string;
  dueLabel: string;
  dayDelta: number;
}

export interface DiseaseInfo {
  id: string;
  nameKh: string;
  nameEn: string;
  category: 'disease' | 'pest' | 'nutrient';
  seasons: RiceSeason[];
  commonStages: string[];
  severity: 'high' | 'medium';
  summary: string;
  symptoms: string[];
  causes: string;
  treatment: string[];
  prevention: string[];
  referenceImage?: string;
}

export interface AiDiagnosisResult {
  isRicePlant: boolean;
  healthStatus: 'healthy' | 'warning' | 'critical';
  statusLabelKh: string;
  detectedIssue: string;
  scientificName: string;
  confidence: string;
  summary: string;
  symptomsObserved: string[];
  cropNeedsNow: string[];
  fertilizerAdvice: string;
  treatmentSteps: string[];
  preventionTips: string[];
}

export interface AiInspectionRecord {
  id: string;
  createdAt: string;
  fieldId?: string;
  fieldName?: string;
  season?: RiceSeason;
  varietyName?: string;
  daysAfterPlanting?: number;
  farmerNotes?: string;
  thumbnailDataUrl: string;
  result: AiDiagnosisResult;
}
