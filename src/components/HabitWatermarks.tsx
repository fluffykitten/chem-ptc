import React from 'react';
import { HabitCriterionId } from '../types/chemistry';

interface HabitWatermarkProps {
  criterionId: HabitCriterionId;
  className?: string;
}

export const HabitWatermark: React.FC<HabitWatermarkProps> = ({
  criterionId,
  className = 'h-24 w-24',
}) => {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {criterionId === 'curiosity' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Magnifying glass */}
          <circle cx="44" cy="44" r="22" />
          <path d="M60 60L78 78" strokeWidth="3.2" />
          {/* Molecule inside lens */}
          <circle cx="44" cy="40" r="4" />
          <circle cx="34" cy="50" r="3" />
          <circle cx="54" cy="50" r="3" />
          <path d="M41 43L36.5 47.5M47 43L51.5 47.5" />
          {/* Inquiry spark */}
          <path d="M72 16V24M68 20H76" />
        </g>
      )}

      {criterionId === 'discipline' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Checklist */}
          <rect x="18" y="20" width="42" height="54" rx="5" />
          <path d="M31 16H47V23H31V16Z" />
          <path d="M27 36L31 40L38 32M43 37H52" />
          <path d="M27 50L31 54L38 46M43 51H52" />
          <path d="M27 63H52" />
          {/* Clock */}
          <circle cx="68" cy="64" r="16" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M68 55V64L74 68" />
        </g>
      )}

      {criterionId === 'conduct' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Open book */}
          <path d="M48 44C41 39 30 39 20 42V74C30 71 41 71 48 76C55 71 66 71 76 74V42C66 39 55 39 48 44Z" />
          <path d="M48 44V76" />
          <path d="M27 52C33 50 38 50 43 52M27 60C33 58 38 58 43 60" />
          <path d="M53 52C58 50 63 50 69 52M53 60C58 58 63 58 69 60" />
          {/* Gentle crescent & star adab emblem */}
          <path d="M49 16C43.5 17 39.5 21.8 40 27.3C40.5 32.8 45.3 36.8 50.8 36.3C46.8 34.8 44.5 31 44.5 26.5C44.5 22 46.5 18.2 49 16Z" />
          <path d="M58 21V27M55 24H61" />
        </g>
      )}

      {criterionId === 'collaboration' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Safety goggles */}
          <path d="M18 30C18 25 22 22 27 22H69C74 22 78 25 78 30V36C78 40.5 74.5 44 70 44H57C53.5 44 51 40 48 40C45 40 42.5 44 39 44H26C21.5 44 18 40.5 18 36V30Z" />
          {/* Paired lab flasks */}
          <path d="M30 52H38M31 52V60L23 74C22 76 23.4 78 25.6 78H42.4C44.6 78 46 76 45 74L37 60V52" />
          <path d="M58 52H66M59 52V60L51 74C50 76 51.4 78 53.6 78H70.4C72.6 78 74 76 73 74L65 60V52" />
        </g>
      )}
    </svg>
  );
};
