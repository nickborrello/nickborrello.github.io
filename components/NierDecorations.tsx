import React, { useId } from 'react';

/**
 * NierBorderBand
 * Renders the iconic NieR: Automata geometric border with repeating
 * dot-triangle clusters (∴ / ▾), micro-ticks, and end square anchors (■).
 */
export const NierBorderBand: React.FC<{
  position?: 'top' | 'bottom';
  className?: string;
  showAnchors?: boolean;
}> = ({ position = 'top', className = '', showAnchors = true }) => {
  const isTop = position === 'top';

  // Multiple bands mount per document; derive a unique pattern id to avoid duplicate DOM ids.
  const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const patternId = `nier-band-${position}-${uniqueId}`;

  return (
    <div
      className={`relative w-full h-[20px] overflow-hidden flex items-center select-none pointer-events-none text-nier-darker ${className}`}
      aria-hidden="true"
    >
      {showAnchors && (
        <span className="w-2 h-2 bg-nier-darker flex-shrink-0 mr-1" />
      )}

      {/* SVG repeating micro-pattern */}
      <svg className="flex-1 h-full w-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="32"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            {/* Main centerline */}
            <line
              x1="0"
              y1={isTop ? "14" : "6"}
              x2="32"
              y2={isTop ? "14" : "6"}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeOpacity="1"
            />
            {/* Repeating vertical tick */}
            <line
              x1="16"
              y1={isTop ? "9" : "6"}
              x2="16"
              y2={isTop ? "14" : "11"}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeOpacity="1"
            />
            {/* 3-dot triangle cluster (∴ or ∵) */}
            {isTop ? (
              <g fill="currentColor" fillOpacity="1">
                <circle cx="16" cy="2" r="1.7" />
                <circle cx="12.8" cy="6" r="1.7" />
                <circle cx="19.2" cy="6" r="1.7" />
              </g>
            ) : (
              <g fill="currentColor" fillOpacity="1">
                <circle cx="12.8" cy="14" r="1.7" />
                <circle cx="19.2" cy="14" r="1.7" />
                <circle cx="16" cy="18" r="1.7" />
              </g>
            )}
            {/* Minor dot accent */}
            <circle
              cx="0"
              cy={isTop ? "14" : "6"}
              r="2.1"
              fill="currentColor"
              fillOpacity="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {showAnchors && (
        <span className="w-2 h-2 bg-nier-darker flex-shrink-0 ml-1" />
      )}
    </div>
  );
};

/**
 * NierCornerFrame
 * Adds subtle technical corner brackets (┌ ┐ └ ┘) to containers.
 */
export const NierCornerFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  bracketSize?: number;
  active?: boolean;
}> = ({ children, className = '', bracketSize = 6, active = false }) => {
  return (
    <div className={`group/frame relative ${className}`}>
      {/* Top-Left */}
      <span
        aria-hidden="true"
        style={{ width: bracketSize, height: bracketSize }}
        className={`absolute -top-px -left-px border-t-2 border-l-2 pointer-events-none transition-colors duration-150 ${
          active ? 'border-accent' : 'border-nier-darker/50 group-hover/frame:border-accent/70'
        }`}
      />
      {/* Top-Right */}
      <span
        aria-hidden="true"
        style={{ width: bracketSize, height: bracketSize }}
        className={`absolute -top-px -right-px border-t-2 border-r-2 pointer-events-none transition-colors duration-150 ${
          active ? 'border-accent' : 'border-nier-darker/50 group-hover/frame:border-accent/70'
        }`}
      />
      {/* Bottom-Left */}
      <span
        aria-hidden="true"
        style={{ width: bracketSize, height: bracketSize }}
        className={`absolute -bottom-px -left-px border-b-2 border-l-2 pointer-events-none transition-colors duration-150 ${
          active ? 'border-accent' : 'border-nier-darker/50 group-hover/frame:border-accent/70'
        }`}
      />
      {/* Bottom-Right */}
      <span
        aria-hidden="true"
        style={{ width: bracketSize, height: bracketSize }}
        className={`absolute -bottom-px -right-px border-b-2 border-r-2 pointer-events-none transition-colors duration-150 ${
          active ? 'border-accent' : 'border-nier-darker/50 group-hover/frame:border-accent/70'
        }`}
      />
      {children}
    </div>
  );
};

/**
 * NierRailMarker
 * The dual vertical track with diamond indicator (▌ | ◆) matching NieR menu selection.
 */
export const NierRailMarker: React.FC<{
  active?: boolean;
  className?: string;
}> = ({ active = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1 flex-shrink-0 select-none ${className}`} aria-hidden="true">
      <span
        className={`w-1 h-4 transition-all duration-150 ${
          active ? 'bg-nier-darker scale-y-110' : 'bg-nier-dark/40'
        }`}
      />
      <span
        className={`w-0.5 h-4 transition-all duration-150 ${
          active ? 'bg-accent' : 'bg-nier-dark/20'
        }`}
      />
      <span
        className={`text-[11px] leading-none transition-opacity duration-150 ${
          active ? 'opacity-100 text-nier-darker font-bold' : 'opacity-0 text-transparent'
        }`}
      >
        ◆
      </span>
    </div>
  );
};
