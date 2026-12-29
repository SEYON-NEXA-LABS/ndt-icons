import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

export function FlangeWeldNeckIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="4" width="3" height="16" rx="1.25" />
      <path d="M7 7q3 1.5 5 2.5v5q-2 1-5 2.5" />
      <path d="M12 9.5h8M12 14.5h8" />
    </svg>
  );
}

export function ReducerConcentricIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 6.5v11A1.5 1.5 0 0 0 6.85 19l11-2.8a1.5 1.5 0 0 0 1.15-1.45V9.25A1.5 1.5 0 0 0 17.85 7.8l-11-2.8A1.5 1.5 0 0 0 5 6.5Z" />
      <path d="M2 12h3M19 12h3" />
    </svg>
  );
}

export function ReducerEccentricIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 7.5v8A1.5 1.5 0 0 0 6.5 17h11a1.5 1.5 0 0 0 1.5-1.5v-4.2a1.5 1.5 0 0 0-1.1-1.45l-11-3.1A1.5 1.5 0 0 0 5 7.5Z" />
      <path d="M2 17h3M19 17h3" />
    </svg>
  );
}

export function TeeEqualIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 10h18M3 14h6.5M14.5 14H21" />
      <path d="M9.5 14v7M14.5 14v7" />
    </svg>
  );
}

export function SpectacleBlindIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="7" r="3.5" />
      <circle cx="12" cy="17" r="3.5" />
      <path d="M12 10.5v3" />
      <path d="M9.5 14.5l5 5" />
    </svg>
  );
}

export function StrainerYIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 10h18M9 10l5 9 3-1.75-4.25-7.25" />
    </svg>
  );
}

export function OrificePlateIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h5.5M15.5 12H21" />
      <path d="M12 5v5M12 14v5" />
      <path d="M9.5 7v10M14.5 7v10" strokeDasharray="1.5 1.5" />
    </svg>
  );
}

export function Elbow90Icon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 18V9a4 4 0 0 1 4-4h9" />
      <path d="M10 18v-5a3 3 0 0 1 3-3h5" />
    </svg>
  );
}

export function Elbow45Icon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 17h4.5a3 3 0 0 0 2.1-.9l5.9-5.9" />
      <path d="M5 13h3.2a2 2 0 0 0 1.4-.6l5.1-5.1" />
    </svg>
  );
}

export function PipeCapIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 8h9a4 4 0 0 1 0 8H4" />
      <path d="M4 7v10" />
    </svg>
  );
}

export function PipeSupportHangerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M8 4h8M12 4v6" />
      <circle cx="12" cy="14" r="4" />
      <path d="M4 14h4M16 14h4" />
    </svg>
  );
}

export function FlowArrowIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h15" />
      <path d="M14.5 8.5Q17 11 19 12q-2 1-4.5 3.5" />
    </svg>
  );
}

export function CmlThicknessPointIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 15h18" />
      <circle cx="12" cy="9" r="4" />
      <path d="M12 13v4" />
    </svg>
  );
}

export function IsometricGridIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </svg>
  );
}

export function PipeSpoolIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="6" width="2.5" height="12" rx="1.25" />
      <rect x="17.5" y="6" width="2.5" height="12" rx="1.25" />
      <path d="M6.5 9.5h11M6.5 14.5h11" />
      <path d="M12 8.5v7" strokeDasharray="1.5 1.5" />
    </svg>
  );
}

export function SteamTrapIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="6" />
      <path d="M3 12h3M18 12h3" />
      <path d="M10 10h4v4h-4Z" />
    </svg>
  );
}

export function ExpansionJointIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h3l1.5-4 2 8 2-8 2 8 2-8 1.5 4h4" />
    </svg>
  );
}

export function RuptureDiscIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h6M15 12h6" />
      <path d="M9 7v10M15 7v10" />
      <path d="M9 9q3 3 6 0" />
    </svg>
  );
}

export function FlameArrestorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="7" width="12" height="10" rx="2" />
      <path d="M3 12h3M18 12h3" />
      <path d="M9.5 7v10M12 7v10M14.5 7v10" strokeDasharray="1.5 1.5" />
    </svg>
  );
}

export function UnionPipeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h5.5M15.5 12H21" />
      <rect x="8.5" y="7" width="3" height="10" rx="1.25" />
      <rect x="12.5" y="7" width="3" height="10" rx="1.25" />
    </svg>
  );
}

export function RunningTrapIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 9h4a2 2 0 0 1 2 2v4a3 3 0 0 0 6 0v-4a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export function BlindFlangeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9.5h10M4 14.5h10" />
      <rect x="14" y="5" width="3" height="14" rx="1.25" />
      <rect x="18" y="6" width="2" height="12" rx="1" />
    </svg>
  );
}

export function PipeAnchorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 10h18" />
      <path d="M12 10v7" />
      <path d="M6 17h12M8 20h8" />
    </svg>
  );
}

export function PipeGuideIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h18" />
      <path d="M7 6v3M17 6v3M7 15v3M17 15v3" />
      <path d="M5 6h14M5 18h14" />
    </svg>
  );
}

export function SlopeDownIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" strokeDasharray="2 2" />
      <path d="M5 7l13 7" />
      <path d="M14.5 15l3.5-1-1-3.5" />
    </svg>
  );
}

/**
 * ISO 14617-3 Elbow Up (+Z vertical turn, non-overlapping single-stroke)
 */
export function ElbowUpIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 19h9a5 5 0 0 0 5-5V5" />
      <path d="M5 14h6a3 3 0 0 0 3-3V5" />
    </svg>
  );
}

/**
 * ISO 14617-3 Elbow Down (-Z vertical turn, non-overlapping single-stroke)
 */
export function ElbowDownIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 5h9a5 5 0 0 1 5 5v9" />
      <path d="M5 10h6a3 3 0 0 1 3 3v6" />
    </svg>
  );
}

/**
 * ISO 14617-3 Tee Outlet Up (non-overlapping single-stroke)
 */
export function TeeOutletUpIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 14h18" />
      <path d="M3 10h6.5M14.5 10H21" />
      <path d="M9.5 10V3M14.5 10V3" />
    </svg>
  );
}

/**
 * ISO 14617-3 Tee Outlet Down (non-overlapping single-stroke)
 */
export function TeeOutletDownIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 10h18" />
      <path d="M3 14h6.5M14.5 14H21" />
      <path d="M9.5 14v7M14.5 14v7" />
    </svg>
  );
}

/**
 * ISO 14617-3 4-Way Equal Pipe Cross (non-overlapping corners)
 */
export function PipeCrossIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M9.5 3v6.5H3" />
      <path d="M14.5 3v6.5H21" />
      <path d="M9.5 21v-6.5H3" />
      <path d="M14.5 21v-6.5H21" />
    </svg>
  );
}

/**
 * ISO 14617 Pipe Spring Hanger Support (non-overlapping single-stroke)
 */
export function SpringHangerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M7 3h10" />
      <path d="M12 3v3" />
      <path d="M12 6l3 2-6 2.5 6 2.5-6 2.5 3 1.5" />
      <path d="M5 19.5a7 7 0 0 1 14 0" />
    </svg>
  );
}

/**
 * ISO 14617 Low-Point Drain Connection (non-overlapping single-stroke)
 */
export function DrainPointIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h18" />
      <path d="M12 8v8" />
      <path d="M9 16l3 4 3-4" />
    </svg>
  );
}
