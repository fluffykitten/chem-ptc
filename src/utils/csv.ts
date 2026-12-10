import { inferGradeLevel } from '../data/presets';
import {
  ChemistryUnit,
  GradeLevel,
  HabitLevel,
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

export function downloadCsvTemplate(
  units: ChemistryUnit[],
  gradeLevel: GradeLevel = '10'
): void {
  const gradeUnits = units.filter((u) => u.gradeLevel === gradeLevel);
  const baseHeaders = [
    'FirstName',
    'LastName',
    'Grade',
    'Class',
    'Pronouns',
    'Curiosity_Inquiry',
    'Assignment_Discipline',
    'Classroom_Conduct',
    'Lab_Collaboration',
  ];

  const unitHeaders = gradeUnits.map((u) => u.symbol);
  const headers = [...baseHeaders, ...unitHeaders];

  const sampleRow = [
    'Tariq',
    'Firdaus',
    gradeLevel,
    `${gradeLevel}A`,
    'he/him',
    '4',
    '3',
    '3',
    '4',
    ...gradeUnits.map((_, idx) => (idx % 2 === 0 ? '3' : '4')),
  ];

  const csvContent = [
    headers.map(escapeCsvCell).join(','),
    sampleRow.map(escapeCsvCell).join(','),
  ].join('\r\n');

  triggerFileDownload(
    `chemptc-grade-${gradeLevel}-template.csv`,
    csvContent,
    'text/csv;charset=utf-8;'
  );
}

export function exportStudentsCsv(
  students: StudentProfile[],
  units: ChemistryUnit[]
): void {
  const headers = [
    'FirstName',
    'LastName',
    'Grade',
    'Class',
    'Pronouns',
    'Curiosity_Inquiry',
    'Assignment_Discipline',
    'Classroom_Conduct',
    'Lab_Collaboration',
    ...units.map((u) => `G${u.gradeLevel}_${u.symbol}`),
    'Completed',
    'TeacherNotes',
  ];

  const lines = students.map((student) => {
    const row = [
      student.firstName,
      student.lastName,
      student.gradeLevel,
      student.period,
      student.pronouns,
      student.learningCharacter.curiosity,
      student.learningCharacter.discipline,
      student.learningCharacter.conduct,
      student.learningCharacter.collaboration,
      ...units.map((u) =>
        u.gradeLevel === student.gradeLevel
          ? student.unitMastery[u.id] ?? 2
          : ''
      ),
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
    version: 3,
    units,
    students,
  };
  triggerFileDownload(
    'chemptc-backup.json',
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8;'
  );
}

function normalizePronouns(raw: string | undefined): Pronouns {
  const val = (raw ?? '').toLowerCase().trim();
  if (val.startsWith('she')) return 'she/her';
  if (val.startsWith('he')) return 'he/him';
  return 'they/them';
}

function normalizeGrade(raw: string | undefined, period: string): GradeLevel {
  const val = (raw ?? '').trim();
  if (val.includes('12')) return '12';
  if (val.includes('11')) return '11';
  if (val.includes('10')) return '10';
  return inferGradeLevel(period);
}

function normalizeHabitLevel(raw: string | undefined): HabitLevel {
  const val = (raw ?? '').toLowerCase().trim();
  if (val === '1' || val === 'needs support' || val === 'needssupport') return 1;
  if (val === '2' || val === 'developing') return 2;
  if (val === '3' || val === 'consistent') return 3;
  if (val === '4' || val === 'exemplary') return 4;
  const num = Number(val);
  if (Number.isFinite(num)) {
    return Math.max(1, Math.min(4, Math.round(num))) as HabitLevel;
  }
  return 3;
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
  const gradeIdx = findCol('grade', 'gradelevel', 'track', 'level');
  const periodIdx = findCol('class', 'period', 'classperiod', 'section');
  const pronounsIdx = findCol('pronouns', 'pronoun');
  const curiosityIdx = findCol(
    'curiosityinquiry',
    'scientificcuriosityinquiry',
    'scientificcuriosity',
    'inquisitiveness',
    'curiosity'
  );
  const disciplineIdx = findCol(
    'assignmentdiscipline',
    'assignmentdeadlinediscipline',
    'deadlinediscipline',
    'discipline'
  );
  const conductIdx = findCol(
    'classroomconduct',
    'classroomconductadab',
    'learningattitude',
    'conduct',
    'adab'
  );
  const collaborationIdx = findCol(
    'labcollaboration',
    'labcollaborationsafety',
    'collaboration'
  );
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

  const unitColumnsByGrade: Record<
    GradeLevel,
    { unit: ChemistryUnit; colIdx: number }[]
  > = {
    '10': [],
    '11': [],
    '12': [],
  };

  for (const unit of units) {
    const gradePrefix = `g${unit.gradeLevel}`;
    const symKey = unit.symbol.toLowerCase().replace(/[^a-z0-9]/g, '');
    const nameKey = unit.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const idKey = unit.id.toLowerCase().replace(/[^a-z0-9]/g, '');
    const prefixedSymKey = `${gradePrefix}${symKey}`;
    const colIdx = headers.findIndex(
      (h) =>
        h === prefixedSymKey ||
        h === idKey ||
        h === symKey ||
        h === nameKey
    );
    unitColumnsByGrade[unit.gradeLevel].push({ unit, colIdx });
  }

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

    const rawPeriod = periodIdx >= 0 ? row[periodIdx] ?? '' : '';
    const gradeLevel = normalizeGrade(
      gradeIdx >= 0 ? row[gradeIdx] : undefined,
      rawPeriod || '10A'
    );
    const period = rawPeriod || `${gradeLevel}A`;

    const unitMastery: Record<string, MasteryLevel> = {};
    for (const { unit, colIdx } of unitColumnsByGrade[gradeLevel]) {
      const cell = colIdx >= 0 ? row[colIdx] : undefined;
      unitMastery[unit.id] = cell ? normalizeMastery(cell) : 2;
    }

    const completedRaw = doneIdx >= 0 ? (row[doneIdx] ?? '').toLowerCase() : '';
    const conferenceCompleted =
      completedRaw === 'yes' || completedRaw === 'true' || completedRaw === '1';

    students.push({
      id: `stu-${Date.now()}-${r}-${Math.random().toString(36).slice(2, 6)}`,
      firstName,
      lastName: lastName || '',
      gradeLevel,
      period,
      pronouns: normalizePronouns(pronounsIdx >= 0 ? row[pronounsIdx] : undefined),
      unitMastery,
      learningCharacter: {
        curiosity: normalizeHabitLevel(
          curiosityIdx >= 0 ? row[curiosityIdx] : undefined
        ),
        discipline: normalizeHabitLevel(
          disciplineIdx >= 0 ? row[disciplineIdx] : undefined
        ),
        conduct: normalizeHabitLevel(
          conductIdx >= 0 ? row[conductIdx] : undefined
        ),
        collaboration: normalizeHabitLevel(
          collaborationIdx >= 0 ? row[collaborationIdx] : undefined
        ),
      },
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
