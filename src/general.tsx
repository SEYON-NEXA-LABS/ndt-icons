import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * ISO 14617-2:2025 — Graphical symbols for diagrams
 * Part 2: Symbols having general application (single-stroke React SVG icons)
 */

export function IsoFlowDirectionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h16" />
      <path d="M14 7l5 5-5 5" />
    </svg>
  );
}

export function IsoFlowBidirectionalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 12h14" />
      <path d="M9 8l-4 4 4 4" />
      <path d="M15 8l4 4-4 4" />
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
      <path d="M3 12h18" />
      <path d="M12 3v18" />
      <circle cx="12" cy="12" r="2.25" fill="currentColor" />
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
      <rect x="6" y="7" width="12" height="10" rx="1" />
      <path d="M4 19L20 5" />
      <path d="M15.5 5H20v4.5" />
    </svg>
  );
}

export function IsoVariabilityPresetIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="7" width="12" height="10" rx="1" />
      <path d="M5 19L18 6" />
      <path d="M15.5 4.5l4 4" />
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
      <path d="M6.5 9a7 7 0 0 1 11 0" />
      <path d="M6.5 5.5V9H10" />
      <path d="M17.5 15a7 7 0 0 1-11 0" />
      <path d="M17.5 18.5V15H14" />
    </svg>
  );
}

export function IsoLinearMotionIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9h16" />
      <path d="M16 5l4 4-4 4" />
      <path d="M20 15H4" />
      <path d="M8 11l-4 4 4 4" />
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
      <path d="M3 10.5h18" />
      <path d="M3 13.5h18" />
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  );
}

export function IsoManualActuatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 19V7" />
      <path d="M7 7h10" />
      <path d="M6 19h12" />
    </svg>
  );
}

export function IsoSignalLineIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h3m3 0h3m3 0h3m3 0h1" />
      <circle cx="4" cy="12" r="1.25" />
      <circle cx="20" cy="12" r="1.25" />
    </svg>
  );
}

export function IsoIndicatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 12l4-4" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function IsoAlarmIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4l8 14H4L12 4Z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="16" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IsoSafetyInterlockIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4l6.5 8-6.5 8-6.5-8L12 4Z" />
      <path d="M9.5 12h5" />
      <path d="M12 9.5v5" />
    </svg>
  );
}

export function IsoGroundEarthIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 4v8" />
      <path d="M5 12h14" />
      <path d="M7.5 15.5h9" />
      <path d="M10 19h4" />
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
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M5 9l2 6 2-6 2 6 2-6 2 6 2-6 2 6" />
    </svg>
  );
}
