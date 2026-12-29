import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * Pack 4: QA, Safety & Reporting (10 Non-Overlapping Single-Stroke Icons)
 */
export function HoldPointIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" />
      <path d="M9.5 8.5v7M14.5 8.5v7M9.5 12h5" />
    </svg>
  );
}

export function WitnessPointIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export function Level3SealIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="M9.5 14.5L8 21l4-2 4 2-1.5-6.5" />
      <path d="M9.8 9.5l1.6 1.6 3.1-3.1" />
    </svg>
  );
}

export function QrAssetTagIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="4" width="6" height="6" rx="0.8" />
      <rect x="14" y="4" width="6" height="6" rx="0.8" />
      <rect x="4" y="14" width="6" height="6" rx="0.8" />
      <path d="M14 14h2.5v2.5M20 14v2M14 20h6M18 18h2v2" />
    </svg>
  );
}

export function PermitToWorkIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="5" y="4" width="14" height="17" rx="1.8" />
      <path d="M9 4V2.5h6V4" />
      <path d="M8.5 10h7M8.5 13.5h4" />
      <path d="M14 16.5l1.5 1.5 2.5-2.5" />
    </svg>
  );
}

export function HardHatIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 15a8 8 0 0 1 16 0" />
      <path d="M2.5 15h19v2a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2Z" />
      <path d="M12 7V4.5" />
    </svg>
  );
}

export function GasDetectorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="5" width="12" height="16" rx="2" />
      <rect x="8.5" y="8" width="7" height="5" rx="0.8" />
      <path d="M9 16.5h2M13 16.5h2" />
      <path d="M9 5V3M15 5V3" />
    </svg>
  );
}

export function ConfinedSpaceIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 16V9a3 3 0 0 1 6 0v7" />
      <path d="M7 16h10" />
    </svg>
  );
}

export function CalibrationCertIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="13" rx="1.8" />
      <path d="M6.5 9.5h7M6.5 13h4" />
      <circle cx="16.5" cy="12.5" r="2.2" />
      <path d="M15.3 14.5 14.5 20l2-1 2 1-.8-5.5" />
    </svg>
  );
}

export function ReportSignedIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6 3h9l4 4v14H6V3Z" />
      <path d="M14.5 3v4.5H19" />
      <path d="M8.5 11h7M8.5 14h4" />
      <path d="M8.5 18c1.2-1.2 2 1.2 3.2 0s2-.8 3.3 0" />
    </svg>
  );
}
