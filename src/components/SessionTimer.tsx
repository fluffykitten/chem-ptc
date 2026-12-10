import React from 'react';

interface SessionTimerProps {
  secondsLeft: number;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
}

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const SessionTimer: React.FC<SessionTimerProps> = ({
  secondsLeft,
  isRunning,
  onToggle,
  onReset,
}) => {
  const isFinished = secondsLeft <= 0;
  const isWarning = secondsLeft > 0 && secondsLeft <= 120;

  const containerStyle = isFinished
    ? 'border-red-300 bg-red-50 text-red-800'
    : isWarning
      ? 'border-amber-300 bg-amber-50 text-amber-900'
      : 'border-slate-300 bg-white text-slate-800';

  return (
    <div
      className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors sm:text-sm ${containerStyle}`}
      role="timer"
      aria-live="off"
      aria-label={`Conference session timer: ${formatTime(secondsLeft)} remaining`}
    >
      <span className="tabular-nums tracking-tight">{formatTime(secondsLeft)}</span>
      <button
        type="button"
        onClick={onToggle}
        disabled={isFinished}
        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-800 transition-colors hover:bg-slate-200 disabled:opacity-40"
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button
        type="button"
        onClick={onReset}
        title="Reset session timer to 08:00"
        className="rounded-md px-1.5 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
      >
        Reset
      </button>
    </div>
  );
};
