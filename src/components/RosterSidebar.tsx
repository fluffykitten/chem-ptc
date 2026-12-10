import React from 'react';
import { HABIT_CRITERIA } from '../data/presets';
import { HabitLevel, StudentProfile } from '../types/chemistry';
import {
  AtomSettingsIcon,
  CheckIcon,
  CloseIcon,
  CsvTableIcon,
  PlusIcon,
  SearchIcon,
} from './Icons';

interface RosterSidebarProps {
  students: StudentProfile[];
  selectedId: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  periodFilter: string;
  onPeriodFilterChange: (period: string) => void;
  statusFilter: 'all' | 'upcoming' | 'done';
  onStatusFilterChange: (status: 'all' | 'upcoming' | 'done') => void;
  onSelectStudent: (id: string) => void;
  onAddStudent: () => void;
  onOpenCsvModal: () => void;
  onOpenUnitsModal: () => void;
  onClearSamples: () => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const RosterSidebar: React.FC<RosterSidebarProps> = ({
  students,
  selectedId,
  searchQuery,
  onSearchChange,
  periodFilter,
  onPeriodFilterChange,
  statusFilter,
  onStatusFilterChange,
  onSelectStudent,
  onAddStudent,
  onOpenCsvModal,
  onOpenUnitsModal,
  onClearSamples,
  searchInputRef,
  isOpenMobile,
  onCloseMobile,
}) => {
  const periods = Array.from(new Set(students.map((s) => s.period))).sort();
  const hasSamples = students.some((s) => s.isSample);
  const completedCount = students.filter((s) => s.conferenceCompleted).length;

  const filtered = students.filter((student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      fullName.includes(q) ||
      student.period.toLowerCase().includes(q);
    const matchesPeriod =
      periodFilter === 'all' || student.period === periodFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'done' && student.conferenceCompleted) ||
      (statusFilter === 'upcoming' && !student.conferenceCompleted);

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  const sidebarContent = (
    <aside
      aria-label="Student roster"
      className="flex h-full w-full flex-col border-r border-slate-200 bg-white"
    >
      {/* Brand header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">
        <div className="min-w-0">
          <img
            src="/icm-logo.png"
            alt="Sekolah Insan Cendekia Madani"
            className="h-8 w-auto max-w-[190px] object-contain"
          />
          <div className="mt-1 text-xs text-slate-600">
            ChemPTC · {completedCount} of {students.length} completed
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close roster drawer"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3 border-b border-slate-200 p-3.5">
        <div>
          <label htmlFor="roster-search" className="sr-only">
            Search students by name or period
          </label>
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              id="roster-search"
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name or class ( / )"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-teal-700 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Period pills */}
        {periods.length > 0 && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by class">
            <button
              type="button"
              onClick={() => onPeriodFilterChange('all')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                periodFilter === 'all'
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {periods.map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => onPeriodFilterChange(period)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  periodFilter === period
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        )}

        {/* Status tabs */}
        <div
          className="grid grid-cols-3 rounded-lg bg-slate-100 p-0.5 text-xs font-medium"
          role="group"
          aria-label="Filter by conference status"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'done', label: 'Done' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusFilterChange(tab.id)}
              className={`rounded-md py-1.5 transition-colors ${
                statusFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sample roster banner */}
      {hasSamples && (
        <div className="flex items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
          <span>Sample ICM roster active.</span>
          <button
            type="button"
            onClick={onClearSamples}
            className="shrink-0 font-semibold text-amber-900 underline hover:text-amber-700"
          >
            Clear samples
          </button>
        </div>
      )}

      {/* Student list */}
      <nav aria-label="Filtered students" className="flex-1 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No matching students</p>
            <p className="mt-1 text-xs text-slate-500">
              {students.length === 0
                ? 'Add a student or import your CSV roster below.'
                : 'Clear your search or class filter to view students.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-1">
            {filtered.map((student) => {
              const isSelected = student.id === selectedId;
              const lowestHabit = HABIT_CRITERIA.map((criterion, idx) => ({
                criterion,
                level: (student.learningCharacter?.[criterion.id] ?? 3) as HabitLevel,
                idx,
              })).sort((a, b) => a.level - b.level || a.idx - b.idx)[0];
              const habitSummary =
                lowestHabit && lowestHabit.level <= 2
                  ? `Focus: ${lowestHabit.criterion.shortLabel}`
                  : 'Strong habits';
              return (
                <li key={student.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStudent(student.id);
                      onCloseMobile();
                    }}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/70'
                        : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`truncate text-sm font-semibold ${
                            isSelected ? 'text-teal-900' : 'text-slate-900'
                          }`}
                        >
                          {student.firstName} {student.lastName}
                        </span>
                        {student.isSample && (
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                            Sample
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-slate-600">
                        {student.period} · {habitSummary}
                      </div>
                    </div>
                    {student.conferenceCompleted && (
                      <span
                        title="Conference completed"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800"
                      >
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </nav>

      {/* Bottom utility actions */}
      <div className="border-t border-slate-200 bg-slate-50/80 p-3">
        <button
          type="button"
          onClick={() => {
            onAddStudent();
            onCloseMobile();
          }}
          className="mb-2 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          <PlusIcon className="h-4 w-4" />
          Add Student
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onOpenCsvModal();
              onCloseMobile();
            }}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            <CsvTableIcon className="h-4 w-4 text-slate-600" />
            CSV Roster
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenUnitsModal();
              onCloseMobile();
            }}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            <AtomSettingsIcon className="h-4 w-4 text-slate-600" />
            Units
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden h-full w-80 shrink-0 lg:block">{sidebarContent}</div>

      {/* Mobile/Tablet slide-over drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-80 max-w-[88vw] shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
