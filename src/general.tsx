import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * ISO 14617-2:2025 — Graphical symbols for diagrams
 * Part 2: Symbols having general application (smooth, non-overlapping single-pass strokes)
 */

export function IsoFlowDirectionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h16M14 7l5 5-5 5" />
    </svg>
  );
}

export function IsoFlowBidirectionalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M9 8l-4 4 4 4M5 12h14M15 8l4 4-4 4" />
    </svg>
  );
}

export function IsoFlowMassEnergyIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h11" />
      <path d="M14 8l7 4-7 4Z" />
    </svg>
  );
}

export function IsoJunctionConnectedIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h7M14 12h7M12 3v7M12 14v7" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export function IsoCrossingUnconnectedIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h6a3 3 0 0 1 6 0h6" />
      <path d="M12 3v18" />
    </svg>
  );
}

export function IsoAdjustabilityIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6 12V7h8M18 11v6H10" />
      <path d="M4 19L19 6M15 5.5h4.5V10" />
    </svg>
  );
}

export function IsoVariabilityPresetIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6 12V7h8M18 11v6H10" />
      <path d="M4.5 19L17.5 6M15.5 4l4 4" />
    </svg>
  );
}

export function IsoRotationCwIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M19 12a7 7 0 1 1-2.1-5" />
      <path d="M17 3v4h-4" />
    </svg>
  );
}

export function IsoRotationBidirectionalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6.5 9a7 7 0 0 1 11 0M6.5 5.5V9H10" />
      <path d="M17.5 15a7 7 0 0 1-11 0M17.5 18.5V15H14" />
    </svg>
  );
}

export function IsoLinearMotionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9h16M16 5l4 4-4 4" />
      <path d="M20 15H4M8 11l-4 4 4 4" />
    </svg>
  );
}

export function IsoOscillationIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12c2.5-6 5-6 7.5 0s5 6 7.5 0 2.5-4 3-4" />
    </svg>
  );
}

export function IsoMechanicalLinkIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
      <path d="M7 10.5h10M7 13.5h10" />
    </svg>
  );
}

export function IsoManualActuatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M7 7h10M12 7v12M6 19h12" />
    </svg>
  );
}

export function IsoSignalLineIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="4" cy="12" r="1.5" />
      <path d="M7.5 12h2m2.5 0h2m2.5 0h2" />
      <circle cx="20" cy="12" r="1.5" />
    </svg>
  );
}

export function IsoIndicatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12.9 11.1L16 8" />
      <circle cx="12" cy="12" r="1.25" />
    </svg>
  );
}

export function IsoAlarmIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4l8 14H4L12 4Z" />
      <path d="M12 9.5v3.5" />
      <circle cx="12" cy="15.75" r="0.6" />
    </svg>
  );
}

export function IsoSafetyInterlockIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4l6.5 8-6.5 8-6.5-8L12 4Z" />
      <path d="M9.5 12h5M12 9.5v5" />
    </svg>
  );
}

export function IsoGroundEarthIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4v8M5 12h14M7.5 15.5h9M10 19h4" />
    </svg>
  );
}

export function IsoBoundaryEnclosureIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="5" width="16" height="14" rx="1.5" strokeDasharray="3 2.5" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export function IsoThermalInsulationIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 7.5h18M3 16.5h18" />
      <path d="M4.5 10.5l2.25 3 2.25-3 2.25 3 2.25-3 2.25 3 2.25-3 1.5 2" />
    </svg>
  );
}
