import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * Instrumentation & Control Symbols
 * Aligned with ISO 14617 Parts 5 & 6 / ISA-5.1 (single-stroke React SVG icons)
 */

export function InstPressureGaugeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="10.5" r="6.5" />
      <path d="M12 17v4" />
      <path d="M9.5 13l5-5" />
      <path d="M9 21h6" />
    </svg>
  );
}

export function InstTemperatureSensorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M10 14.5V6a2 2 0 1 1 4 0v8.5a3.5 3.5 0 1 1-4 0Z" />
      <path d="M12 9v7" />
      <circle cx="12" cy="17.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function InstFlowMeterIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h4m10 0h4" />
      <circle cx="12" cy="12" r="5" />
      <path d="M9.5 10l5 2-5 2" />
    </svg>
  );
}

export function InstLevelIndicatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="8" y="3.5" width="8" height="17" rx="1.5" />
      <path d="M8 13h8" />
      <path d="M11 8h2M11 10.5h2M11 15.5h2M11 18h2" />
    </svg>
  );
}

export function InstTransmitterIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="11" r="6.5" />
      <path d="M6.2 11h11.6" />
      <path d="M12 17.5v3.5" />
      <path d="M9.5 8.5l2.5 2.5 2.5-2.5" />
    </svg>
  );
}

export function InstControllerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="1.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M7.5 12h9" />
    </svg>
  );
}

export function InstRecorderIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="4.5" width="16" height="15" rx="1.5" />
      <path d="M6.5 14.5l3-4 3 2.5 5-5.5" />
      <path d="M6.5 16.5h11" />
    </svg>
  );
}

export function InstSwitchIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 13h5" />
      <path d="M16 13h5" />
      <circle cx="8" cy="13" r="1.5" />
      <circle cx="16" cy="13" r="1.5" />
      <path d="M9.2 12l5.8-4.5" />
    </svg>
  );
}

export function InstOrificeFlowIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h18M3 16h18" />
      <path d="M12 5v5.5M12 13.5V19" />
      <circle cx="9.5" cy="5.5" r="1" fill="currentColor" />
      <circle cx="14.5" cy="5.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function InstThermowellFlangedIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M7 6h10" />
      <path d="M10 6v10l2 4 2-4V6" />
      <path d="M5 10h14" />
    </svg>
  );
}

export function InstAnalyzerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 3.5l7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Z" />
      <path d="M9 14l2-4 2 3 2-5" />
    </svg>
  );
}

export function InstPneumaticSignalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h18" />
      <path d="M7.5 9l-2 6" />
      <path d="M10.5 9l-2 6" />
      <path d="M15.5 9l-2 6" />
      <path d="M18.5 9l-2 6" />
    </svg>
  );
}
