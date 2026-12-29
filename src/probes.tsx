import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

export function ProbeStraightIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="4" width="12" height="8" rx="1.5" />
      <path d="M6 15h12" />
      <path d="M12 12v8" strokeDasharray="2 2" />
      <path d="M9.5 18.5 12 21l2.5-2.5" />
    </svg>
  );
}

export function ProbeAngleIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6.5 15h9.5a1.25 1.25 0 0 0 1.25-1.25V10.2a1 1 0 0 0-1.45-.9l-9.6 4.4A1 1 0 0 0 6.5 15Z" />
      <rect x="8.5" y="5.5" width="7" height="4.5" rx="1.5" transform="rotate(-28 12 7.75)" />
      <path d="M11 15l6 6" strokeDasharray="2 2" />
    </svg>
  );
}

export function PautArrayIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="4" width="16" height="6" rx="2" />
      <path d="M7 4v6M10 4v6M13 4v6M16 4v6" />
      <path d="M12 10l-5 10M12 10v10M12 10l5 10" strokeDasharray="2 2" />
    </svg>
  );
}

export function TofdPairIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="5" height="4" rx="1.25" />
      <rect x="16" y="5" width="5" height="4" rx="1.25" />
      <path d="M2 10h20" />
      <path d="M5.5 9l6.5 7 6.5-7" strokeDasharray="2 2" />
      <circle cx="12" cy="16" r="1.5" />
    </svg>
  );
}

export function WeldVGrooveIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h6l3 8 3-8h6" />
      <path d="M3 16h18" />
      <path d="M9 8c1.8-1.5 4.2-1.5 6 0" />
    </svg>
  );
}

export function DefectCrackIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M12 5l-2 4 3 3-2.5 4 1.5 3" />
    </svg>
  );
}

/**
 * Pack 1: NDT Methods & Hardware (10 Non-Overlapping Single-Stroke Icons)
 */
export function ProbeEddyCurrentIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 3v5" />
      <ellipse cx="12" cy="10" rx="5" ry="2" />
      <ellipse cx="12" cy="13.5" rx="5" ry="2" />
      <path d="M4 19h16" />
      <path d="M9 17.5a5 2.2 0 0 0 6 0" strokeDasharray="2 2" />
    </svg>
  );
}

export function ProbeMagneticYokeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6 17V9a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v8" />
      <path d="M4 17h4M16 17h4" />
      <path d="M8.5 15.5c2 2.2 5 2.2 7 0" strokeDasharray="2 2" />
      <path d="M12 5V2.5" />
    </svg>
  );
}

export function DyePenetrantIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="9" width="7" height="11" rx="1.5" />
      <path d="M8 9V6.5h3V9" />
      <path d="M13 7.5l6-2.5M13 8l6.5 1M13 8.5l5.5 3.5" strokeDasharray="2 2" />
    </svg>
  );
}

export function RtSourceCameraIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="8" width="9" height="9" rx="2" />
      <circle cx="7.5" cy="12.5" r="2" />
      <path d="M12 12.5h4" />
      <path d="M16 10l5-3v11l-5-3" />
    </svg>
  );
}

export function XrayTubeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="5" y="4" width="14" height="6" rx="2" />
      <path d="M9 10h6" />
      <path d="M9 10l-4 10h14l-4-10" strokeDasharray="2 2" />
      <circle cx="12" cy="7" r="1.2" />
    </svg>
  );
}

export function RadiationWarningIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M10.3 10.7 7.6 6.2a6.8 6.8 0 0 1 8.8 0l-2.7 4.5" />
      <path d="M10 12H4.8a7.2 7.2 0 0 0 3.4 6.1L11 13.7" />
      <path d="M14 12h5.2a7.2 7.2 0 0 1-3.4 6.1L13 13.7" />
    </svg>
  );
}

export function MflScannerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="10" width="16" height="5.5" rx="1.5" />
      <path d="M12 10V4h5" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
      <path d="M3 20.5h18" />
    </svg>
  );
}

export function ThicknessGaugeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="5" y="3" width="11" height="17" rx="2" />
      <rect x="7.5" y="5.5" width="6" height="5" rx="0.8" />
      <path d="M8 14h2M11 14h2M8 17h5" />
      <path d="M16 14c3 0 4 2 4 4.5" />
      <path d="M18.5 19.5h3" />
    </svg>
  );
}

export function CalibrationBlockIiwIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 18h18V9h-5V6H3v12Z" />
      <circle cx="8" cy="11.5" r="2" />
      <path d="M14 18a4 4 0 0 1 4-4" strokeDasharray="2 2" />
    </svg>
  );
}

export function IrisTurbineIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5" strokeDasharray="2 2" />
    </svg>
  );
}
