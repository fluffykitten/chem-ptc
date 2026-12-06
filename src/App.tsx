import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AcademicMasterySection } from './components/AcademicMasterySection';
import { CharacterSection } from './components/CharacterSection';
import { CsvModal } from './components/CsvModal';
import {
  CheckIcon,
  CsvTableIcon,
  FlaskHexIcon,
  MenuIcon,
  PlusIcon,
  PresentIcon,
  SlidersIcon,
} from './components/Icons';
import { LearningProfileSection } from './components/LearningProfileSection';
import { PresentationDeck } from './components/PresentationDeck';
import { QuickPrepDrawer } from './components/QuickPrepDrawer';
import { RosterSidebar } from './components/RosterSidebar';
import { TakeawaySection } from './components/TakeawaySection';
import { TeacherNotesPanel } from './components/TeacherNotesPanel';
import { UnitsModal } from './components/UnitsModal';
import { generateStudentNarrative } from './engine/narrativeEngine';
import {
  bulkSaveStudents,
  clearSampleStudents,
  deleteStudent,
  getAllStudents,
  initDb,
  saveStudent,
  saveUnits,
} from './storage/db';
import {
  ChemistryUnit,
  FollowUpItem,
  MasteryLevel,
  StudentProfile,
} from './types/chemistry';

export function App() {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [units, setUnits] = useState<ChemistryUnit[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'done'>('all');

  const [isPresentation, setIsPresentation] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentProfile | null>(null);
  const [csvModalOpen, setCsvModalOpen] = useState(false);
  const [unitsModalOpen, setUnitsModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await initDb();
      setStudents(data.students);
      setUnits(data.units);
      setSelectedId((prev) =>
        prev && data.students.some((s) => s.id === prev)
          ? prev
          : data.students[0]?.id ?? null
      );
    } catch {
      setLoadError(
        'Could not open the local IndexedDB database in this browser. Check storage permissions or private-browsing limits.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  // Keyboard shortcuts: '/' or Ctrl/Cmd+K focuses search; Escape exits Presentation Mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPresentation && !drawerOpen && !csvModalOpen && !unitsModalOpen) {
        setIsPresentation(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (!isPresentation && ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setIsMobileSidebarOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 0);
      } else if (!isPresentation && !isTypingField && e.key === '/') {
        e.preventDefault();
        setIsMobileSidebarOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresentation, drawerOpen, csvModalOpen, unitsModalOpen]);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedId) ?? null,
    [students, selectedId]
  );

  const generatedCopy = useMemo(() => {
    if (!selectedStudent) return null;
    return generateStudentNarrative(selectedStudent, units);
  }, [selectedStudent, units]);

  const upsertStudent = async (updated: StudentProfile) => {
    setStudents((prev) => {
      const exists = prev.some((s) => s.id === updated.id);
      const next = exists
        ? prev.map((s) => (s.id === updated.id ? updated : s))
        : [...prev, updated];
      return next.sort((a, b) =>
        `${a.period} ${a.lastName} ${a.firstName}`.localeCompare(
          `${b.period} ${b.lastName} ${b.firstName}`
        )
      );
    });
    setSelectedId(updated.id);
    await saveStudent(updated);
  };

  const handleDeleteStudent = async (id: string) => {
    await deleteStudent(id);
    const remaining = await getAllStudents();
    setStudents(remaining);
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }
  };

  const handleToggleCompleted = async () => {
    if (!selectedStudent) return;
    await upsertStudent({
      ...selectedStudent,
      conferenceCompleted: !selectedStudent.conferenceCompleted,
      updatedAt: Date.now(),
    });
  };

  const handleQuickMasteryChange = async (unitId: string, level: MasteryLevel) => {
    if (!selectedStudent) return;
    await upsertStudent({
      ...selectedStudent,
      unitMastery: {
        ...selectedStudent.unitMastery,
        [unitId]: level,
      },
      updatedAt: Date.now(),
    });
  };

  const handleShufflePhrasing = async () => {
    if (!selectedStudent) return;
    await upsertStudent({
      ...selectedStudent,
      variantSeed: (selectedStudent.variantSeed ?? 0) + 1,
      updatedAt: Date.now(),
    });
  };

  const handleUpdateNotes = async (notes: string) => {
    if (!selectedStudent) return;
    await upsertStudent({
      ...selectedStudent,
      teacherNotes: notes,
      updatedAt: Date.now(),
    });
  };

  const handleUpdateFollowUps = async (items: FollowUpItem[]) => {
    if (!selectedStudent) return;
    await upsertStudent({
      ...selectedStudent,
      followUps: items,
      updatedAt: Date.now(),
    });
  };

  const handleClearSamples = async () => {
    const remaining = await clearSampleStudents();
    setStudents(remaining);
    setSelectedId(remaining[0]?.id ?? null);
  };

  const handleImportStudents = async (
    imported: StudentProfile[],
    mode: 'merge' | 'replace'
  ) => {
    await bulkSaveStudents(imported, mode);
    const all = await getAllStudents();
    setStudents(all);
    setSelectedId(imported[0]?.id ?? all[0]?.id ?? null);
  };

  const handleSaveUnits = async (updatedUnits: ChemistryUnit[]) => {
    await saveUnits(updatedUnits);
    setUnits(updatedUnits);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8F9] p-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700 text-white">
            <FlaskHexIcon className="h-6 w-6" />
          </div>
          <h1 className="text-base font-semibold text-slate-900">
            Loading ChemPTC Booth Workspace
          </h1>
          <p className="text-sm text-slate-600">
            Restoring local student profiles and chemistry units from browser storage...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8F9] p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-white p-6 text-center shadow-xs">
          <h1 className="text-lg font-semibold text-slate-900">
            Local Storage Unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-600">{loadError}</p>
          <button
            type="button"
            onClick={loadWorkspace}
            className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (isPresentation && selectedStudent && generatedCopy) {
    return (
      <PresentationDeck
        student={selectedStudent}
        units={units}
        copy={generatedCopy}
        onExit={() => setIsPresentation(false)}
      />
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F6F8F9] text-slate-900">
      {!isPresentation && (
        <RosterSidebar
          students={students}
          selectedId={selectedId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          periodFilter={periodFilter}
          onPeriodFilterChange={setPeriodFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onSelectStudent={setSelectedId}
          onAddStudent={() => {
            setEditingStudent(null);
            setDrawerOpen(true);
          }}
          onOpenCsvModal={() => setCsvModalOpen(true)}
          onOpenUnitsModal={() => setUnitsModalOpen(true)}
          onClearSamples={handleClearSamples}
          searchInputRef={searchInputRef}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Booth Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {!isPresentation && (
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                aria-label="Open student roster"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
            )}

            {isPresentation && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
                <FlaskHexIcon className="h-5 w-5" />
              </div>
            )}

            {selectedStudent ? (
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h1>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    Class {selectedStudent.period}
                  </span>
                  {isPresentation && (
                    <span className="rounded-md bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                      Chemistry Conference Profile
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <h1 className="text-lg font-semibold text-slate-900">
                Chemistry Conference Booth
              </h1>
            )}
          </div>

          {selectedStudent && (
            <div className="flex flex-wrap items-center gap-2">
              {!isPresentation && (
                <>
                  <button
                    type="button"
                    onClick={handleToggleCompleted}
                    aria-pressed={selectedStudent.conferenceCompleted}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      selectedStudent.conferenceCompleted
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckIcon className="h-4 w-4" />
                    {selectedStudent.conferenceCompleted
                      ? 'Completed'
                      : 'Mark Completed'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingStudent(selectedStudent);
                      setDrawerOpen(true);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
                  >
                    <SlidersIcon className="h-4 w-4 text-slate-600" />
                    Quick Edit
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsPresentation((prev) => !prev)}
                aria-pressed={isPresentation}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isPresentation
                    ? 'border border-slate-300 bg-slate-900 text-white hover:bg-slate-800'
                    : 'bg-teal-700 text-white hover:bg-teal-800'
                }`}
              >
                <PresentIcon className="h-4 w-4" />
                {isPresentation ? 'Exit Presentation (Esc)' : 'Presentation Mode'}
              </button>
            </div>
          )}
        </header>

        {/* Scrollable Profile Workspace */}
        <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8">
          {!selectedStudent || !generatedCopy ? (
            <div className="mx-auto mt-10 max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <FlaskHexIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                Your chemistry roster is empty
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Add a student directly with Quick Prep or download the CSV template to load your full class roster.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingStudent(null);
                    setDrawerOpen(true);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add First Student
                </button>
                <button
                  type="button"
                  onClick={() => setCsvModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <CsvTableIcon className="h-4 w-4" />
                  Open CSV Roster
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`mx-auto space-y-5 pb-10 ${
                isPresentation ? 'max-w-5xl' : 'max-w-4xl'
              }`}
            >
              <AcademicMasterySection
                student={selectedStudent}
                units={units}
                summaryText={generatedCopy.academicSummary}
                isPresentation={isPresentation}
                onEditMasteryQuick={handleQuickMasteryChange}
              />

              <LearningProfileSection
                student={selectedStudent}
                summaryText={generatedCopy.learningSummary}
              />

              <CharacterSection
                student={selectedStudent}
                narrativeText={generatedCopy.characterNarrative}
                isPresentation={isPresentation}
                hasCustomOverride={Boolean(
                  selectedStudent.customOverrides?.characterNarrative?.trim()
                )}
                onShufflePhrasing={handleShufflePhrasing}
              />

              <TakeawaySection
                studentFirstName={selectedStudent.firstName}
                studentActions={generatedCopy.studentActions}
                parentTip={generatedCopy.parentTip}
              />

              {!isPresentation && (
                <TeacherNotesPanel
                  student={selectedStudent}
                  onUpdateNotes={handleUpdateNotes}
                  onUpdateFollowUps={handleUpdateFollowUps}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Drawers & Modals */}
      <QuickPrepDrawer
        isOpen={drawerOpen}
        initialStudent={editingStudent}
        units={units}
        onClose={() => setDrawerOpen(false)}
        onSave={upsertStudent}
        onDelete={handleDeleteStudent}
      />

      <CsvModal
        isOpen={csvModalOpen}
        students={students}
        units={units}
        onClose={() => setCsvModalOpen(false)}
        onImportStudents={handleImportStudents}
      />

      <UnitsModal
        isOpen={unitsModalOpen}
        units={units}
        onClose={() => setUnitsModalOpen(false)}
        onSaveUnits={handleSaveUnits}
      />
    </div>
  );
}

export default App;
