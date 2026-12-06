import React from 'react';

interface IconProps {
  className?: string;
}

export const FlaskHexIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 7.5H14.5M10.75 7.5V11.2L7.5 16.2C7.2 16.7 7.55 17.3 8.15 17.3H15.85C16.45 17.3 16.8 16.7 16.5 16.2L13.25 11.2V7.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <circle cx="8.75" cy="8.75" r="5.5" stroke="currentColor" strokeWidth="1.75" />
    <path
      d="M13 13L17 17"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const PresentIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect
      x="2.5"
      y="3.5"
      width="15"
      height="10.5"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path
      d="M7 16.5H13M10 14V16.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const SlidersIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 6H16M4 10H16M4 14H16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <circle cx="7" cy="6" r="1.75" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.65" />
    <circle cx="13" cy="10" r="1.75" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.65" />
    <circle cx="8.5" cy="14" r="1.75" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.65" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 10.5L8.25 14.25L15.75 6.25"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 4.25V15.75M4.25 10H15.75"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const ShuffleIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M15.5 4.5V8H12M4.5 15.5V12H8"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.2 8A5.75 5.75 0 0 0 5.3 6.8M4.8 12A5.75 5.75 0 0 0 14.7 13.2"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const CsvTableIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect
      x="3"
      y="4"
      width="14"
      height="12"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path
      d="M3 8.5H17M8.5 8.5V16"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export const AtomSettingsIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <circle cx="10" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.65" />
    <path
      d="M10 3.25V5M10 15V16.75M3.25 10H5M15 10H16.75M5.2 5.2L6.45 6.45M13.55 13.55L14.8 14.8M14.8 5.2L13.55 6.45M6.45 13.55L5.2 14.8"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 5.75H15.5M8 5.75V4.25C8 3.84 8.34 3.5 8.75 3.5H11.25C11.66 3.5 12 3.84 12 4.25V5.75M6.25 5.75L6.9 15.25C6.95 15.96 7.54 16.5 8.25 16.5H11.75C12.46 16.5 13.05 15.96 13.1 15.25L13.75 5.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 3.75V12.25M10 12.25L6.75 9M10 12.25L13.25 9M4 15.75H16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 12.25V3.75M10 3.75L6.75 7M10 3.75L13.25 7M4 15.75H16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
