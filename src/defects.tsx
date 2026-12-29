import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * Pack 2: NDT Defects & Damage Mechanisms (10 Non-Overlapping Single-Stroke Icons)
 */
export function DefectPorosityIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <circle cx="8" cy="10" r="1.4" />
      <circle cx="14.5" cy="9.5" r="1.8" />
      <circle cx="11" cy="14.5" r="1.5" />
      <circle cx="16.5" cy="14.5" r="1" />
    </svg>
  );
}

export function DefectSlagInclusionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M7.5 12l2.5-2.5 4 1 2.5 2-3.5 2.5-4-.5Z" />
    </svg>
  );
}

export function DefectLackOfFusionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 7h6l3 10 3-10h6" />
      <path d="M3 17h18" />
      <path d="M13.3 15.2 15.6 8.2" strokeWidth={2.2} />
    </svg>
  );
}

export function DefectIncompletePenetrationIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 7h6l2.5 7M21 7h-6l-2.5 7" />
      <path d="M3 17h7.5M13.5 17H21" />
      <path d="M10.5 14.5V19M13.5 14.5V19" />
    </svg>
  );
}

export function DefectUndercutIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 9h5a1.5 1.5 0 0 1 1.5 1.5c0 .9 1.5.9 2.5-1.5 1 2.4 2.5 2.4 2.5 1.5A1.5 1.5 0 0 1 16 9h5" />
      <path d="M3 17h18" />
    </svg>
  );
}

export function DefectPittingIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 9h4l1.5 4.5 1.5-4.5h3l2 6 2-6h4" />
      <path d="M3 18h18" />
    </svg>
  );
}

export function DefectLaminationIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="1.5" />
      <path d="M6.5 12h11" strokeWidth={2} />
      <path d="M8.5 9.5h7M8.5 14.5h7" strokeDasharray="2 2" />
    </svg>
  );
}

export function DefectErosionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h3c3 0 3.5 5 6 5s3-5 6-5h3" />
      <path d="M3 17h18" />
    </svg>
  );
}

export function DefectDentIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h5c1.5 0 2.5 3.5 4 3.5s2.5-3.5 4-3.5h5" />
      <path d="M3 16h5c1.5 0 2.5 3.5 4 3.5s2.5-3.5 4-3.5h5" />
    </svg>
  );
}

export function DefectBlisterIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 15h4a5 5 0 0 1 10 0h4" />
      <path d="M3 18h18" />
      <path d="M9.5 14.5a2.8 2.8 0 0 1 5 0" strokeDasharray="2 2" />
    </svg>
  );
}
