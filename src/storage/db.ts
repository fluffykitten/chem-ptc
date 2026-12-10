import { DBSchema, IDBPDatabase, openDB } from 'idb';
import { DEFAULT_UNITS, SAMPLE_STUDENTS, inferGradeLevel } from '../data/presets';
import {
  ChemistryUnit,
  GradeLevel,
  HabitLevel,
  LearningCharacterRatings,
  StudentProfile,
} from '../types/chemistry';

interface ChemPtcSchema extends DBSchema {
  students: {
    key: string;
    value: StudentProfile;
  };
  units: {
    key: string;
    value: ChemistryUnit;
  };
  meta: {
    key: string;
    value: { key: string; value: unknown };
  };
}

const DB_NAME = 'chem-ptc-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<ChemPtcSchema>> | null = null;

function clampHabit(val: unknown, fallback: HabitLevel = 3): HabitLevel {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(1, Math.min(4, Math.round(num))) as HabitLevel;
}

function normalizeGradeLevel(raw: unknown, period: string): GradeLevel {
  if (raw === '10' || raw === '11' || raw === '12') return raw;
  return inferGradeLevel(period);
}

function normalizeUnitRecord(
  raw: ChemistryUnit & Partial<{ gradeLevel: GradeLevel }>
): ChemistryUnit {
  return {
    ...raw,
    gradeLevel:
      raw.gradeLevel === '10' || raw.gradeLevel === '11' || raw.gradeLevel === '12'
        ? raw.gradeLevel
        : '10',
  };
}

function sortUnits(units: ChemistryUnit[]): ChemistryUnit[] {
  return units.sort(
    (a, b) =>
      Number(a.gradeLevel) - Number(b.gradeLevel) ||
      a.atomicNumber - b.atomicNumber
  );
}

function normalizeStudentRecord(raw: StudentProfile & Record<string, unknown>): StudentProfile {
  const existing = raw.learningCharacter as Partial<LearningCharacterRatings> | undefined;
  const learningCharacter: LearningCharacterRatings = {
    curiosity: clampHabit(existing?.curiosity, 3),
    discipline: clampHabit(existing?.discipline, 3),
    conduct: clampHabit(existing?.conduct, 3),
    collaboration: clampHabit(existing?.collaboration, 3),
  };

  const rawOverrides = raw.customOverrides as
    | (StudentProfile['customOverrides'] & {
        learningSummary?: string;
        characterNarrative?: string;
      })
    | undefined;

  let customOverrides = raw.customOverrides;
  if (rawOverrides) {
    const combinedSummary =
      rawOverrides.learningCharacterSummary?.trim() ||
      [rawOverrides.learningSummary?.trim(), rawOverrides.characterNarrative?.trim()]
        .filter(Boolean)
        .join(' ');
    customOverrides = {
      academicSummary: rawOverrides.academicSummary,
      learningCharacterSummary: combinedSummary || undefined,
      studentActions: rawOverrides.studentActions,
      parentTip: rawOverrides.parentTip,
    };
  }

  return {
    id: raw.id,
    firstName: raw.firstName,
    lastName: raw.lastName,
    gradeLevel: normalizeGradeLevel(raw.gradeLevel, raw.period ?? '10A'),
    period: raw.period,
    pronouns: raw.pronouns,
    unitMastery: raw.unitMastery ?? {},
    learningCharacter,
    variantSeed: raw.variantSeed ?? 0,
    customOverrides,
    teacherNotes: raw.teacherNotes ?? '',
    followUps: raw.followUps ?? [],
    conferenceCompleted: Boolean(raw.conferenceCompleted),
    isSample: raw.isSample,
    updatedAt: raw.updatedAt ?? Date.now(),
  };
}

function getDb(): Promise<IDBPDatabase<ChemPtcSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<ChemPtcSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('students')) {
          db.createObjectStore('students', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('units')) {
          db.createObjectStore('units', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('meta')) {
          db.createObjectStore('meta', { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export async function initDb(): Promise<{
  students: StudentProfile[];
  units: ChemistryUnit[];
}> {
  const db = await getDb();
  const initializedFlag = await db.get('meta', 'initialized');

  let units = await db.getAll('units');
  let students = await db.getAll('students');

  if (!initializedFlag) {
    const tx = db.transaction(['units', 'students', 'meta'], 'readwrite');
    for (const unit of DEFAULT_UNITS) {
      await tx.objectStore('units').put(unit);
    }
    for (const student of SAMPLE_STUDENTS) {
      await tx.objectStore('students').put(student);
    }
    await tx.objectStore('meta').put({ key: 'initialized', value: true });
    await tx.objectStore('meta').put({ key: 'icm_samples_v2', value: true });
    await tx.objectStore('meta').put({ key: 'learning_character_v3', value: true });
    await tx.objectStore('meta').put({ key: 'grade_units_v4', value: true });
    await tx.objectStore('meta').put({ key: 'grade_units_v5', value: true });
    await tx.objectStore('meta').put({ key: 'real_roster_v6', value: true });
    await tx.objectStore('meta').put({ key: 'real_roster_v7', value: true });
    await tx.objectStore('meta').put({ key: 'topic_cards_v8', value: true });
    await tx.done;

    units = [...DEFAULT_UNITS];
    students = [...SAMPLE_STUDENTS];
  } else {
    const migratedV7 = await db.get('meta', 'real_roster_v7');
    if (!migratedV7) {
      const tx = db.transaction(['units', 'students', 'meta'], 'readwrite');
      await tx.objectStore('units').clear();
      for (const unit of DEFAULT_UNITS) {
        await tx.objectStore('units').put(unit);
      }
      for (const existing of students) {
        if (existing.isSample) {
          await tx.objectStore('students').delete(existing.id);
        } else {
          const normalized = normalizeStudentRecord(
            existing as StudentProfile & Record<string, unknown>
          );
          await tx.objectStore('students').put(normalized);
        }
      }
      for (const student of SAMPLE_STUDENTS) {
        await tx.objectStore('students').put(student);
      }
      await tx.objectStore('meta').put({ key: 'icm_samples_v2', value: true });
      await tx.objectStore('meta').put({ key: 'learning_character_v3', value: true });
      await tx.objectStore('meta').put({ key: 'grade_units_v4', value: true });
      await tx.objectStore('meta').put({ key: 'grade_units_v5', value: true });
      await tx.objectStore('meta').put({ key: 'real_roster_v6', value: true });
      await tx.objectStore('meta').put({ key: 'real_roster_v7', value: true });
      await tx.objectStore('meta').put({ key: 'topic_cards_v8', value: true });
      await tx.done;
      units = await db.getAll('units');
      students = await db.getAll('students');
    } else {
      const migratedV8 = await db.get('meta', 'topic_cards_v8');
      if (!migratedV8) {
        const tx = db.transaction(['units', 'meta'], 'readwrite');
        await tx.objectStore('units').clear();
        for (const unit of DEFAULT_UNITS) {
          await tx.objectStore('units').put(unit);
        }
        await tx.objectStore('meta').put({ key: 'topic_cards_v8', value: true });
        await tx.done;
        units = await db.getAll('units');
      }
    }
  }

  const normalizedUnits = sortUnits(units.map(normalizeUnitRecord));
  const normalizedStudents = students
    .map((s) => normalizeStudentRecord(s as StudentProfile & Record<string, unknown>))
    .sort((a, b) =>
      `${a.period} ${a.lastName} ${a.firstName}`.localeCompare(
        `${b.period} ${b.lastName} ${b.firstName}`
      )
    );

  return { students: normalizedStudents, units: normalizedUnits };
}

export async function getAllStudents(): Promise<StudentProfile[]> {
  const db = await getDb();
  const students = await db.getAll('students');
  return students
    .map((s) => normalizeStudentRecord(s as StudentProfile & Record<string, unknown>))
    .sort((a, b) =>
      `${a.period} ${a.lastName} ${a.firstName}`.localeCompare(
        `${b.period} ${b.lastName} ${b.firstName}`
      )
    );
}

export async function saveStudent(student: StudentProfile): Promise<void> {
  const db = await getDb();
  await db.put('students', { ...student, updatedAt: Date.now() });
}

export async function deleteStudent(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('students', id);
}

export async function bulkSaveStudents(
  students: StudentProfile[],
  mode: 'merge' | 'replace'
): Promise<void> {
  const db = await getDb();
  const tx = db.transaction('students', 'readwrite');
  if (mode === 'replace') {
    await tx.store.clear();
  }
  for (const student of students) {
    await tx.store.put(
      normalizeStudentRecord(student as StudentProfile & Record<string, unknown>)
    );
  }
  await tx.done;
}

export async function clearSampleStudents(): Promise<StudentProfile[]> {
  const db = await getDb();
  const all = await db.getAll('students');
  const tx = db.transaction('students', 'readwrite');
  for (const student of all) {
    if (student.isSample) {
      await tx.store.delete(student.id);
    }
  }
  await tx.done;
  return getAllStudents();
}

export async function getAllUnits(): Promise<ChemistryUnit[]> {
  const db = await getDb();
  const units = await db.getAll('units');
  return sortUnits(units.map(normalizeUnitRecord));
}

export async function saveUnits(units: ChemistryUnit[]): Promise<void> {
  const db = await getDb();
  const tx = db.transaction('units', 'readwrite');
  await tx.store.clear();
  for (const unit of units) {
    await tx.store.put(normalizeUnitRecord(unit));
  }
  await tx.done;
}

export async function restoreDefaultRoster(): Promise<{
  students: StudentProfile[];
  units: ChemistryUnit[];
}> {
  const db = await getDb();
  const tx = db.transaction(['units', 'students', 'meta'], 'readwrite');
  await tx.objectStore('units').clear();
  for (const unit of DEFAULT_UNITS) {
    await tx.objectStore('units').put(unit);
  }
  for (const student of SAMPLE_STUDENTS) {
    await tx.objectStore('students').put(student);
  }
  await tx.objectStore('meta').put({ key: 'initialized', value: true });
  await tx.objectStore('meta').put({ key: 'real_roster_v7', value: true });
  await tx.done;

  const allStudents = await getAllStudents();
  const allUnits = await getAllUnits();
  return { students: allStudents, units: allUnits };
}
