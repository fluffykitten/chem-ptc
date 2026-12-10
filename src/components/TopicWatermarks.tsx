import React from 'react';
import { ChemistryUnit } from '../types/chemistry';

interface TopicWatermarkProps {
  unit: ChemistryUnit;
  className?: string;
}

type WatermarkKind =
  | 'states'
  | 'atoms'
  | 'environment'
  | 'experimental'
  | 'stoichiometry'
  | 'electrochemistry'
  | 'reactions'
  | 'energetics'
  | 'transition'
  | 'organic'
  | 'spectroscopy'
  | 'default';

function resolveWatermarkKind(unit: ChemistryUnit): WatermarkKind {
  switch (unit.id) {
    case 'g10-sm':
      return 'states';
    case 'g10-ae':
      return 'atoms';
    case 'g10-en':
      return 'environment';
    case 'g10-ed':
      return 'experimental';
    case 'g11-st':
      return 'stoichiometry';
    case 'g11-el':
    case 'g12-el':
      return 'electrochemistry';
    case 'g11-rx':
    case 'g12-eq':
      return 'reactions';
    case 'g12-th':
      return 'energetics';
    case 'g12-tr':
      return 'transition';
    case 'g12-og':
      return 'organic';
    case 'g12-an':
      return 'spectroscopy';
    default: {
      const name = unit.name.toLowerCase();
      if (name.includes('state') || name.includes('matter')) return 'states';
      if (name.includes('atom') || name.includes('element') || name.includes('bond'))
        return 'atoms';
      if (name.includes('environment') || name.includes('water') || name.includes('air'))
        return 'environment';
      if (name.includes('experimental') || name.includes('lab') || name.includes('design'))
        return 'experimental';
      if (name.includes('stoich') || name.includes('mole')) return 'stoichiometry';
      if (name.includes('electro')) return 'electrochemistry';
      if (name.includes('reaction') || name.includes('equilib') || name.includes('kinetic'))
        return 'reactions';
      if (name.includes('energetic') || name.includes('entropy') || name.includes('thermo'))
        return 'energetics';
      if (name.includes('transition')) return 'transition';
      if (name.includes('organic')) return 'organic';
      if (name.includes('spectr') || name.includes('nmr')) return 'spectroscopy';
      return 'default';
    }
  }
}

export const TopicWatermark: React.FC<TopicWatermarkProps> = ({
  unit,
  className = 'h-24 w-24',
}) => {
  const kind = resolveWatermarkKind(unit);

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {kind === 'states' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          {/* Packed solid grid */}
          <circle cx="18" cy="64" r="4.5" />
          <circle cx="29" cy="64" r="4.5" />
          <circle cx="18" cy="75" r="4.5" />
          <circle cx="29" cy="75" r="4.5" />
          {/* Transition arrow */}
          <path d="M40 60L52 48M46 48H52V54" />
          {/* Loose gas/liquid particles */}
          <circle cx="62" cy="24" r="4.5" />
          <circle cx="79" cy="34" r="4.5" />
          <circle cx="67" cy="45" r="4.5" />
          <circle cx="78" cy="62" r="4.5" />
          <path d="M56 20L60 16M82 28L87 24M74 52L80 50" />
        </g>
      )}

      {kind === 'atoms' && (
        <g stroke="currentColor" strokeWidth="2.2">
          <circle cx="48" cy="48" r="6" fill="currentColor" />
          <ellipse cx="48" cy="48" rx="34" ry="14" transform="rotate(30 48 48)" />
          <ellipse cx="48" cy="48" rx="34" ry="14" transform="rotate(-30 48 48)" />
          <ellipse cx="48" cy="48" rx="34" ry="14" transform="rotate(90 48 48)" />
          <circle cx="75" cy="33" r="3" fill="currentColor" />
          <circle cx="21" cy="63" r="3" fill="currentColor" />
          <circle cx="48" cy="14" r="3" fill="currentColor" />
        </g>
      )}

      {kind === 'environment' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="44" cy="52" r="24" />
          <path d="M22 46C30 42 36 48 43 44C50 40 56 46 66 43" />
          <path d="M26 62C34 58 41 64 50 60C56 57 60 60 64 62" />
          {/* Water droplet */}
          <path d="M72 16C72 16 82 28 82 35C82 40.5 77.5 45 72 45C66.5 45 62 40.5 62 35C62 28 72 16 72 16Z" />
        </g>
      )}

      {kind === 'experimental' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Conical flask */}
          <path d="M36 22H52M40 22V38L24 68C22.5 71 24.6 74.5 28 74.5H60C63.4 74.5 65.5 71 64 68L48 38V22" />
          <path d="M30 60H58" />
          {/* Graduated burette / measurement ticks */}
          <path d="M74 20V72" />
          <path d="M69 28H74M69 38H74M69 48H74M69 58H74" />
        </g>
      )}

      {kind === 'stoichiometry' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Balance beam & fulcrum */}
          <path d="M48 22V74M32 74H64" />
          <path d="M20 34L76 28" />
          {/* Left pan */}
          <path d="M20 34L12 52H28L20 34Z" />
          <path d="M10 52C12 57 28 57 30 52" />
          {/* Right pan */}
          <path d="M76 28L68 46H84L76 28Z" />
          <path d="M66 46C68 51 84 51 86 46" />
        </g>
      )}

      {kind === 'electrochemistry' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Beaker */}
          <path d="M20 40V76H76V40" />
          <path d="M20 52H76" />
          {/* Electrodes */}
          <rect x="30" y="34" width="7" height="32" rx="1.5" />
          <rect x="59" y="34" width="7" height="32" rx="1.5" />
          {/* Circuit & battery */}
          <path d="M33.5 34V20H44M62.5 34V20H52" />
          <path d="M44 14V26M52 17V23" />
          {/* Gas bubbles */}
          <circle cx="40" cy="46" r="2" />
          <circle cx="56" cy="44" r="2" />
        </g>
      )}

      {kind === 'reactions' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Activation energy curve */}
          <path d="M16 68H28C36 68 40 26 50 26C60 26 64 54 74 54H84" />
          {/* Reversible arrows */}
          <path d="M34 78H62M57 74L62 78" />
          <path d="M62 84H34M39 88L34 84" />
        </g>
      )}

      {kind === 'energetics' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 22V74H80" />
          <path d="M24 34H42L56 60H74" />
          <path d="M48 34V60M44 55L48 60L52 55" />
        </g>
      )}

      {kind === 'transition' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="48" cy="48" r="8" />
          <path d="M48 18V40M48 56V78M18 48H40M56 48H78M27 27L42 42M54 54L69 69" />
          <circle cx="48" cy="16" r="3" />
          <circle cx="48" cy="80" r="3" />
          <circle cx="16" cy="48" r="3" />
          <circle cx="80" cy="48" r="3" />
        </g>
      )}

      {kind === 'organic' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="48,22 70,35 70,61 48,74 26,61 26,35" />
          <circle cx="48" cy="48" r="13" />
          <path d="M70 35L82 28" />
        </g>
      )}

      {kind === 'spectroscopy' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 72H82" />
          <path d="M24 72V44M30 72V56M46 72V22M52 72V34M58 72V48M72 72V38" />
        </g>
      )}

      {kind === 'default' && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="48,20 72,34 72,62 48,76 24,62 24,34" />
          <circle cx="48" cy="48" r="10" />
        </g>
      )}
    </svg>
  );
};
