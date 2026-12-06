import { DBSchema, IDBPDatabase, openDB } from 'idb';
import { DEFAULT_UNITS, SAMPLE_STUDENTS } from '../data/presets';
import { ChemistryUnit, StudentProfile } from '../types/chemistry';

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
    await tx.done;

    units = [...DEFAULT_UNITS];
    students = [...SAMPLE_STUDENTS];
  } else {
    const icmMigrated = await db.get('meta', 'icm_samples_v2');
    if (!icmMigrated) {
      const tx = db.transaction(['students', 'meta'], 'readwrite');
      for (const existing of students) {
        if (existing.isSample) {
          await tx.objectStore('students').delete(existing.id);
        }
      }
      for (const sample of SAMPLE_STUDENTS) {
        await tx.objectStore('students').put(sample);
      }
      await tx.objectStore('meta').put({ key: 'icm_samples_v2', value: true });
      await tx.done;
      students = await db.getAll('students');
    }
  }

  units.sort((a, b) => a.atomicNumber - b.atomicNumber);
  students.sort((a, b) =>
    `${a.period} ${a.lastName} ${a.firstName}`.localeCompare(
      `${b.period} ${b.lastName} ${b.firstName}`
    )
  );

  return { students, units };
}

export async function getAllStudents(): Promise<StudentProfile[]> {
  const db = await getDb();
  const students = await db.getAll('students');
  return students.sort((a, b) =>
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
    await tx.store.put(student);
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
  return units.sort((a, b) => a.atomicNumber - b.atomicNumber);
}

export async function saveUnits(units: ChemistryUnit[]): Promise<void> {
  const db = await getDb();
  const tx = db.transaction('units', 'readwrite');
  await tx.store.clear();
  for (const unit of units) {
    await tx.store.put(unit);
  }
  await tx.done;
}
