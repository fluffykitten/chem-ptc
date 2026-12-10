import React, { useEffect, useRef, useState } from 'react';
import { GRADE_LEVELS } from '../data/presets';
import { ChemistryUnit, GradeLevel, StudentProfile } from '../types/chemistry';
import {
  downloadCsvTemplate,
  exportJsonBackup,
  exportStudentsCsv,
  parseStudentsCsv,
} from '../utils/csv';
import { CloseIcon, DownloadIcon, UploadIcon } from './Icons';

interface CsvModalProps {
  isOpen: boolean;
  students: StudentProfile[];
  units: ChemistryUnit[];
  onClose: () => void;
  onImportStudents: (
    imported: StudentProfile[],
    mode: 'merge' | 'replace'
  ) => Promise<void>;
}

export const CsvModal: React.FC<CsvModalProps> = ({
  isOpen,
  students,
  units,
  onClose,
  onImportStudents,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [templateGrade, setTemplateGrade] = useState<GradeLevel>('10');
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    warnings?: string[];
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFeedback(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    try {
      const text = await file.text();
      const parsed = parseStudentsCsv(text, units);
      if (parsed.errors.length > 0) {
        setFeedback({
          type: 'error',
          message: parsed.errors[0],
        });
        return;
      }

      if (parsed.students.length === 0) {
        setFeedback({
          type: 'error',
          message: 'No valid student rows were found in that CSV file.',
          warnings: parsed.warnings,
        });
        return;
      }

      await onImportStudents(parsed.students, importMode);
      setFeedback({
        type: 'success',
        message: `Imported ${parsed.students.length} student${
          parsed.students.length === 1 ? '' : 's'
        } (${importMode === 'replace' ? 'replaced existing roster' : 'added to roster'}).`,
        warnings: parsed.warnings,
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Could not read that file. Make sure it is a UTF-8 CSV file.',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="csv-modal-title" className="text-lg font-semibold text-slate-900">
              CSV Roster Template &amp; Backup
            </h2>
            <p className="text-xs text-slate-600">
              Batch-prepare profiles in Excel or Google Sheets, then import offline.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CSV dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Step 1: Download Template */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  1. Download CSV Template
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Columns for Name, Grade, Class, the 4 Learning &amp; Character criteria (1 to 4), and Grade {templateGrade} units ({units.filter((u) => u.gradeLevel === templateGrade).map((u) => u.symbol).join(', ')}) scored 1 to 4.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Select grade level for CSV template"
                  value={templateGrade}
                  onChange={(e) => setTemplateGrade(e.target.value as GradeLevel)}
                  className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-teal-700 focus:outline-none"
                >
                  {GRADE_LEVELS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label} ({g.track})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => downloadCsvTemplate(units, templateGrade)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <DownloadIcon className="h-4 w-4 text-teal-700" />
                  Download Template
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Import CSV */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">
              2. Import Completed CSV
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              All data stays locally in this browser.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-800">
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === 'merge'}
                  onChange={() => setImportMode('merge')}
                  className="accent-teal-700"
                />
                Add to current roster
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === 'replace'}
                  onChange={() => setImportMode('replace')}
                  className="accent-teal-700"
                />
                Replace existing roster
              </label>
            </div>

            <div className="mt-3">
              <input
                ref={fileInputRef}
                id="csv-upload-input"
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileChange}
                className="sr-only"
              />
              <label
                htmlFor="csv-upload-input"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
              >
                <UploadIcon className="h-4 w-4" />
                Choose CSV File to Import
              </label>
            </div>

            {feedback && (
              <div
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs ${
                  feedback.type === 'success'
                    ? 'border-teal-200 bg-teal-50 text-teal-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <p className="font-medium">{feedback.message}</p>
                {feedback.warnings && feedback.warnings.length > 0 && (
                  <ul className="mt-1 list-disc pl-4">
                    {feedback.warnings.slice(0, 4).map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Step 3: Export Backup */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <span className="text-xs text-slate-600">
              Export your current roster ({students.length} students) for safekeeping:
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportStudentsCsv(students, units)}
                disabled={students.length === 0}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => exportJsonBackup(students, units)}
                disabled={students.length === 0}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                JSON Backup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
