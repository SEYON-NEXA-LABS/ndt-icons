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
