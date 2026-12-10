export type MasteryLevel = 1 | 2 | 3 | 4;

export type GradeLevel = '10' | '11' | '12';

export type HabitLevel = 1 | 2 | 3 | 4;

export type HabitCriterionId =
  | 'curiosity'
  | 'discipline'
  | 'conduct'
  | 'collaboration';

export type LearningCharacterRatings = Record<HabitCriterionId, HabitLevel>;

export type Pronouns = 'she/her' | 'he/him' | 'they/them';

export interface ChemistryUnit {
  id: string;
  gradeLevel: GradeLevel;
  atomicNumber: number;
  symbol: string;
  name: string;
  focusArea: string;
  levelDescriptors?: Record<MasteryLevel, string>;
}

export interface FollowUpItem {
  id: string;
  text: string;
  done: boolean;
}

export interface CustomNarrativeOverrides {
  academicSummary?: string;
  learningCharacterSummary?: string;
  studentActions?: string[];
  parentTip?: string;
}

export interface StudentProfile {
  id: string;
  firstName: string;
  lastName: string;
  gradeLevel: GradeLevel;
  period: string;
  pronouns: Pronouns;
  /** Unit ID -> 1 (Emerging) .. 4 (Exemplary) */
  unitMastery: Record<string, MasteryLevel>;
  /** Learning & Character criterion ID -> 1 (Needs Support) .. 4 (Exemplary) */
  learningCharacter: LearningCharacterRatings;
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
  learningCharacterHeadline: string;
  learningCharacterSummary: string;
  studentActions: string[];
  parentTip: string;
}

export interface HabitCriterionDefinition {
  id: HabitCriterionId;
  label: string;
  shortLabel: string;
  description: string;
  levelDescriptors: Record<HabitLevel, string>;
  /** 3 distinct phrasing variants per rating level (1..4) */
  levelPhrases: Record<HabitLevel, [string, string, string]>;
  growthActions: [string, string];
  enrichmentActions: [string, string];
  parentTips: [string, string];
}
