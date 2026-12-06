import {
  GROWTH_DISPOSITIONS,
  LEARNER_ARCHETYPES,
  STRENGTH_DISPOSITIONS,
} from '../data/presets';
import {
  ArchetypeId,
  ChemistryUnit,
  MasteryLevel,
  Pronouns,
  StudentProfile,
} from '../types/chemistry';

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** RFC-4180 compliant CSV parser handling quoted fields, escaped quotes, and CRLF/LF */
export function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i += 1) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.length > 0));
}

function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCsvTemplate(units: ChemistryUnit[]): void {
  const baseHeaders = [
    'FirstName',
    'LastName',
    'Class',
    'Pronouns',
    'Archetype',
    'Strengths',
    'GrowthArea',
    'HandsOn_Theoretical',
    'Conceptual_Quantitative',
    'Independent_Collaborative',
    'Methodical_Exploratory',
  ];

  const unitHeaders = units.map((u) => u.symbol);
  const headers = [...baseHeaders, ...unitHeaders];

  const sampleRow = [
    'Tariq',
    'Firdaus',
    '10A',
    'he/him',
    'hands-on-investigator',
    'lab-curiosity;collaborative-leadership;conceptual-connectors',
    'show-work-steps',
    '2',
    '3',
    '4',
    '3',
    ...units.map((_, idx) => (idx % 2 === 0 ? '3' : '4')),
  ];

  const csvContent = [
    headers.map(escapeCsvCell).join(','),
    sampleRow.map(escapeCsvCell).join(','),
  ].join('\r\n');

  triggerFileDownload('chemptc-template.csv', csvContent, 'text/csv;charset=utf-8;');
}

export function exportStudentsCsv(
  students: StudentProfile[],
  units: ChemistryUnit[]
): void {
  const headers = [
    'FirstName',
    'LastName',
    'Class',
    'Pronouns',
    'Archetype',
    'Strengths',
    'GrowthArea',
    'HandsOn_Theoretical',
    'Conceptual_Quantitative',
    'Independent_Collaborative',
    'Methodical_Exploratory',
    ...units.map((u) => u.symbol),
    'Completed',
    'TeacherNotes',
  ];

  const lines = students.map((student) => {
    const row = [
      student.firstName,
      student.lastName,
      student.period,
      student.pronouns,
      student.archetypeId,
      student.strengthIds.join(';'),
      student.growthId,
      student.spectrum.handsOnVsTheoretical,
      student.spectrum.conceptualVsQuantitative,
      student.spectrum.independentVsCollaborative,
      student.spectrum.methodicalVsExploratory,
      ...units.map((u) => student.unitMastery[u.id] ?? 2),
      student.conferenceCompleted ? 'Yes' : 'No',
      student.teacherNotes,
    ];
    return row.map(escapeCsvCell).join(',');
  });

  const csvContent = [headers.map(escapeCsvCell).join(','), ...lines].join('\r\n');
  triggerFileDownload('chemptc-roster-export.csv', csvContent, 'text/csv;charset=utf-8;');
}

export function exportJsonBackup(
  students: StudentProfile[],
  units: ChemistryUnit[]
): void {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: 1,
    units,
    students,
  };
  triggerFileDownload(
    'chemptc-backup.json',
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8;'
  );
}

function clampScale(raw: string | undefined, min: number, max: number, fallback: number): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.round(parsed)));
}

function normalizePronouns(raw: string | undefined): Pronouns {
  const val = (raw ?? '').toLowerCase().trim();
  if (val.startsWith('she')) return 'she/her';
  if (val.startsWith('he')) return 'he/him';
  return 'they/them';
}

function normalizeArchetype(raw: string | undefined): ArchetypeId {
  const val = (raw ?? '').toLowerCase().trim();
  const byId = LEARNER_ARCHETYPES.find((a) => a.id === val);
  if (byId) return byId.id;
  const byLabel = LEARNER_ARCHETYPES.find(
    (a) => a.label.toLowerCase() === val || a.label.toLowerCase().includes(val)
  );
  if (byLabel && val.length > 0) return byLabel.id;
  return 'hands-on-investigator';
}

function normalizeStrengths(raw: string | undefined): string[] {
  if (!raw) return ['lab-curiosity', 'collaborative-leadership'];
  const parts = raw
    .split(/[;|,]/)
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);

  const mapped: string[] = [];
  for (const part of parts) {
    const match = STRENGTH_DISPOSITIONS.find(
      (s) => s.id === part || s.label.toLowerCase() === part
    );
    if (match && !mapped.includes(match.id)) {
      mapped.push(match.id);
    }
  }
  return mapped.length > 0
    ? mapped.slice(0, 3)
    : ['lab-curiosity', 'collaborative-leadership'];
}

function normalizeGrowth(raw: string | undefined): string {
  const val = (raw ?? '').toLowerCase().trim();
  const match = GROWTH_DISPOSITIONS.find(
    (g) => g.id === val || g.label.toLowerCase() === val
  );
  return match ? match.id : 'show-work-steps';
}

function normalizeMastery(raw: string | undefined): MasteryLevel {
  const val = (raw ?? '').toLowerCase().trim();
  if (val === '1' || val === 'emerging') return 1;
  if (val === '2' || val === 'developing') return 2;
  if (val === '3' || val === 'proficient') return 3;
  if (val === '4' || val === 'exemplary') return 4;
  const num = Number(val);
  if (Number.isFinite(num)) {
    return Math.max(1, Math.min(4, Math.round(num))) as MasteryLevel;
  }
  return 2;
}

export interface CsvParseResult {
  students: StudentProfile[];
  warnings: string[];
  errors: string[];
}

export function parseStudentsCsv(
  text: string,
  units: ChemistryUnit[]
): CsvParseResult {
  const rows = parseCsvRows(text);
  if (rows.length < 2) {
    return {
      students: [],
      warnings: [],
      errors: ['CSV must include a header row and at least one student row.'],
    };
  }

  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const findCol = (...candidates: string[]): number =>
    headers.findIndex((h) => candidates.includes(h));

  const firstIdx = findCol('firstname', 'first', 'givenname');
  const lastIdx = findCol('lastname', 'last', 'surname');
  const fullNameIdx = findCol('name', 'student', 'studentname');
  const periodIdx = findCol('class', 'period', 'classperiod', 'section');
  const pronounsIdx = findCol('pronouns', 'pronoun');
  const archetypeIdx = findCol('archetype', 'learnerarchetype');
  const strengthsIdx = findCol('strengths', 'strength', 'dispositions');
  const growthIdx = findCol('growtharea', 'growth', 'growthdisposition');
  const hoIdx = findCol('handsonvstheoretical', 'handsontheoretical');
  const cqIdx = findCol('conceptualvsquantitative', 'conceptualquantitative');
  const icIdx = findCol('independentvscollaborative', 'independentcollaborative');
  const meIdx = findCol('methodicalvsexploratory', 'methodicalexploratory');
  const notesIdx = findCol('teachernotes', 'notes');
  const doneIdx = findCol('completed', 'conferencecompleted');

  if (firstIdx === -1 && fullNameIdx === -1) {
    return {
      students: [],
      warnings: [],
      errors: [
        'Missing student name column. Include FirstName/LastName or Name in the header row.',
      ],
    };
  }

  const unitColumnMap = units.map((unit) => {
    const symKey = unit.symbol.toLowerCase().replace(/[^a-z0-9]/g, '');
    const nameKey = unit.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const idKey = unit.id.toLowerCase().replace(/[^a-z0-9]/g, '');
    const colIdx = headers.findIndex(
      (h) => h === symKey || h === nameKey || h === idKey
    );
    return { unit, colIdx };
  });

  const warnings: string[] = [];
  const students: StudentProfile[] = [];

  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    let firstName = firstIdx >= 0 ? row[firstIdx] ?? '' : '';
    let lastName = lastIdx >= 0 ? row[lastIdx] ?? '' : '';

    if (!firstName && fullNameIdx >= 0 && row[fullNameIdx]) {
      const tokens = row[fullNameIdx].split(/\s+/);
      firstName = tokens[0] ?? '';
      lastName = tokens.slice(1).join(' ');
    }

    if (!firstName) {
      warnings.push(`Row ${r + 1} skipped: missing student first name.`);
      continue;
    }

    const period = (periodIdx >= 0 ? row[periodIdx] : '') || '10A';
    const unitMastery: Record<string, MasteryLevel> = {};
    for (const { unit, colIdx } of unitColumnMap) {
      unitMastery[unit.id] =
        colIdx >= 0 ? normalizeMastery(row[colIdx]) : 2;
    }

    const completedRaw = doneIdx >= 0 ? (row[doneIdx] ?? '').toLowerCase() : '';
    const conferenceCompleted =
      completedRaw === 'yes' || completedRaw === 'true' || completedRaw === '1';

    students.push({
      id: `stu-${Date.now()}-${r}-${Math.random().toString(36).slice(2, 6)}`,
      firstName,
      lastName: lastName || '',
      period,
      pronouns: normalizePronouns(pronounsIdx >= 0 ? row[pronounsIdx] : undefined),
      unitMastery,
      archetypeId: normalizeArchetype(
        archetypeIdx >= 0 ? row[archetypeIdx] : undefined
      ),
      spectrum: {
        handsOnVsTheoretical: clampScale(
          hoIdx >= 0 ? row[hoIdx] : undefined,
          1,
          5,
          3
        ),
        conceptualVsQuantitative: clampScale(
          cqIdx >= 0 ? row[cqIdx] : undefined,
          1,
          5,
          3
        ),
        independentVsCollaborative: clampScale(
          icIdx >= 0 ? row[icIdx] : undefined,
          1,
          5,
          3
        ),
        methodicalVsExploratory: clampScale(
          meIdx >= 0 ? row[meIdx] : undefined,
          1,
          5,
          3
        ),
      },
      strengthIds: normalizeStrengths(
        strengthsIdx >= 0 ? row[strengthsIdx] : undefined
      ),
      growthId: normalizeGrowth(growthIdx >= 0 ? row[growthIdx] : undefined),
      variantSeed: r,
      teacherNotes: notesIdx >= 0 ? row[notesIdx] ?? '' : '',
      followUps: [],
      conferenceCompleted,
      isSample: false,
      updatedAt: Date.now(),
    });
  }

  return { students, warnings, errors: [] };
}
