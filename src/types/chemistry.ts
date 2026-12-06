export type MasteryLevel = 1 | 2 | 3 | 4;

export type Pronouns = 'she/her' | 'he/him' | 'they/them';

export type ArchetypeId =
  | 'hands-on-investigator'
  | 'analytical-solver'
  | 'visual-synthesizer'
  | 'collaborative-explorer'
  | 'methodical-craftsperson'
  | 'curious-theorist';

export interface ChemistryUnit {
  id: string;
  atomicNumber: number;
  symbol: string;
  name: string;
  focusArea: string;
}

export interface LearningSpectrum {
  /** 1 = Hands-On Lab, 5 = Theoretical */
  handsOnVsTheoretical: number;
  /** 1 = Conceptual, 5 = Quantitative */
  conceptualVsQuantitative: number;
  /** 1 = Independent, 5 = Collaborative */
  independentVsCollaborative: number;
  /** 1 = Methodical, 5 = Exploratory */
  methodicalVsExploratory: number;
}

export interface FollowUpItem {
  id: string;
  text: string;
  done: boolean;
}

export interface CustomNarrativeOverrides {
  academicSummary?: string;
  learningSummary?: string;
  characterNarrative?: string;
  studentActions?: string[];
  parentTip?: string;
}

export interface StudentProfile {
  id: string;
  firstName: string;
  lastName: string;
  period: string;
  pronouns: Pronouns;
  /** Unit ID -> 1 (Emerging) .. 4 (Exemplary) */
  unitMastery: Record<string, MasteryLevel>;
  archetypeId: ArchetypeId;
  spectrum: LearningSpectrum;
  /** 2 to 3 strength disposition IDs */
  strengthIds: string[];
  /** 1 growth disposition ID */
  growthId: string;
  /** Seed offset incremented when teacher shuffles narrative phrasing */
  variantSeed: number;
  customOverrides?: CustomNarrativeOverrides;
  teacherNotes: string;
  followUps: FollowUpItem[];
  conferenceCompleted: boolean;
  isSample?: boolean;
  updatedAt: number;
}

export interface GeneratedProfileCopy {
  welcomeLine: string;
  academicHeadline: string;
  academicSummary: string;
  learningHeadline: string;
  learningSummary: string;
  characterHeadline: string;
  characterNarrative: string;
  studentActions: string[];
  parentTip: string;
}

export interface DispositionOption {
  id: string;
  label: string;
  /** 3 distinct phrasing variants woven into Character & Dispositions prose */
  phrases: [string, string, string];
}

export interface GrowthDispositionOption {
  id: string;
  label: string;
  /** 3 distinct phrasing variants framed constructively */
  phrases: [string, string, string];
  suggestedActions: [string, string];
  parentTips: [string, string];
}

export interface ArchetypeDefinition {
  id: ArchetypeId;
  label: string;
  shortTagline: string;
  description: string;
  classroomInsight: [string, string, string];
}
