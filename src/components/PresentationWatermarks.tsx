import React from 'react';

export const PresentationWatermarks: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Top-left: Benzene hexagon chain + faint cat paw prints */}
      <svg
        viewBox="0 0 260 200"
        fill="none"
        className="absolute -left-6 top-12 h-52 w-64 text-teal-700/[0.07]"
      >
        {/* First benzene hexagon */}
        <polygon
          points="70,35 102,53 102,89 70,107 38,89 38,53"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="71" r="17" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" />
        {/* Connected bond + second hexagon */}
        <line x1="102" y1="89" x2="128" y2="104" stroke="currentColor" strokeWidth="2.2" />
        <polygon
          points="160,86 192,104 192,140 160,158 128,140 128,104"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="160" y1="95" x2="184" y2="109" stroke="currentColor" strokeWidth="1.6" />
        <line x1="184" y1="135" x2="160" y2="149" stroke="currentColor" strokeWidth="1.6" />
        <line x1="136" y1="109" x2="136" y2="135" stroke="currentColor" strokeWidth="1.6" />

        {/* Subtle cat paw print */}
        <g transform="translate(200, 38) rotate(-14)" fill="currentColor">
          <ellipse cx="14" cy="18" rx="6.5" ry="5.5" />
          <circle cx="7" cy="9" r="2.3" />
          <circle cx="12.5" cy="6.5" r="2.3" />
          <circle cx="18.5" cy="7.5" r="2.3" />
          <circle cx="22.5" cy="12" r="2.2" />
        </g>
      </svg>

      {/* Bottom-left: Faint molecular bond & single paw */}
      <svg
        viewBox="0 0 180 140"
        fill="none"
        className="absolute bottom-12 left-4 hidden h-36 w-44 text-slate-700/[0.06] sm:block"
      >
        <g transform="translate(18, 72) rotate(18)" fill="currentColor">
          <ellipse cx="14" cy="18" rx="6.5" ry="5.2" />
          <circle cx="7" cy="9" r="2.2" />
          <circle cx="12.5" cy="6.5" r="2.2" />
          <circle cx="18.5" cy="7.5" r="2.2" />
          <circle cx="22.5" cy="12" r="2.1" />
        </g>
        <circle cx="96" cy="94" r="7" stroke="currentColor" strokeWidth="2" />
        <line x1="102" y1="90" x2="128" y2="75" stroke="currentColor" strokeWidth="2" />
        <circle cx="134" cy="71" r="5" stroke="currentColor" strokeWidth="2" />
        <line x1="99" y1="100" x2="116" y2="122" stroke="currentColor" strokeWidth="2" />
        <circle cx="120" cy="127" r="4.5" stroke="currentColor" strokeWidth="2" />
      </svg>

      {/* Bottom-right: Minimalist Cat-Ear Erlenmeyer Flask with rising bubbles */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute bottom-10 right-4 h-56 w-56 text-teal-800/[0.085]"
      >
        {/* Rising chemistry bubbles */}
        <circle
          cx="104"
          cy="126"
          r="3.2"
          stroke="currentColor"
          strokeWidth="1.6"
          className="animate-flask-bubble"
        />
        <circle
          cx="116"
          cy="132"
          r="2.4"
          stroke="currentColor"
          strokeWidth="1.5"
          className="animate-flask-bubble"
          style={{ animationDelay: '1.5s' }}
        />
        <circle
          cx="109"
          cy="120"
          r="2.1"
          stroke="currentColor"
          strokeWidth="1.5"
          className="animate-flask-bubble"
          style={{ animationDelay: '3s' }}
        />

        {/* Flask neck + cat ears */}
        <path
          d="M92 64V88L58 158C54.5 165.2 59.8 173.5 67.8 173.5H152.2C160.2 173.5 165.5 165.2 162 158L128 88V64"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cat ears perched cleanly on the flask rim */}
        <path
          d="M89 64L93 46L104 60H116L127 46L131 64"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Minimalist whiskers & liquid meniscus */}
        <path
          d="M72 138C88 134 102 142 114 139C126 136 138 140 148 138"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Subtle cat face inside the liquid line */}
        <circle cx="98" cy="153" r="2.2" fill="currentColor" />
        <circle cx="122" cy="153" r="2.2" fill="currentColor" />
        <path
          d="M107 157L110 160L113 157"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Whiskers */}
        <path
          d="M76 151L88 153M75 158L88 157M144 151L132 153M145 158L132 157"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
