import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * Instrumentation & Control Symbols
 * Aligned with ISO 14617 Parts 5 & 6 / ISA-5.1 (smooth, non-overlapping single-pass strokes)
 */

export function InstPressureGaugeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="10.5" r="6.5" />
      <path d="M12 17v4M9 21h6M9.5 13l4.5-4.5" />
    </svg>
  );
}

export function InstTemperatureSensorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M10 14.5V6a2 2 0 1 1 4 0v8.5a3.5 3.5 0 1 1-4 0Z" />
      <path d="M12 9v6.5" />
      <circle cx="12" cy="17.5" r="1.2" />
    </svg>
  );
}

export function InstFlowMeterIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h4M17 12h4" />
      <circle cx="12" cy="12" r="5" />
      <path d="M10 10l4.5 2-4.5 2" />
    </svg>
  );
}

export function InstLevelIndicatorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="8" y="3.5" width="8" height="17" rx="1.5" />
      <path d="M8.5 13h7M10.5 7.5h3M10.5 10.25h3M10.5 15.75h3M10.5 18h3" />
    </svg>
  );
}

export function InstTransmitterIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="11" r="6.5" />
      <path d="M6 11h12M12 17.5v3.5M9.5 8.5l2.5 2.2 2.5-2.2" />
    </svg>
  );
}

export function InstControllerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="1.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M7.8 12h8.4" />
    </svg>
  );
}

export function InstRecorderIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="4" y="4.5" width="16" height="15" rx="1.5" />
      <path d="M6.5 14l3-3.5 3 2.2 5-5.2M6.5 16.5h11" />
    </svg>
  );
}

export function InstSwitchIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 13h3.5M17.5 13H21" />
      <circle cx="8" cy="13" r="1.5" />
      <circle cx="16" cy="13" r="1.5" />
      <path d="M9.2 12l5.4-4.2" />
    </svg>
  );
}

export function InstOrificeFlowIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 8h18M3 16h18" />
      <path d="M12 8.2v2.8M12 13v2.8" />
      <circle cx="9.2" cy="5.5" r="1.1" />
      <circle cx="14.8" cy="5.5" r="1.1" />
    </svg>
  );
}

export function InstThermowellFlangedIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M7 6h10M5 10h5M14 10h5" />
      <path d="M10 6v10l2 4 2-4V6" />
    </svg>
  );
}

export function InstAnalyzerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 3.5l7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Z" />
      <path d="M8.5 14l2.2-4 2 3 2.5-5" />
    </svg>
  );
}

export function InstPneumaticSignalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h18" />
      <path d="M6.5 9l-1 2M9.5 9l-1 2M15 9l-1 2M18 9l-1 2" />
      <path d="M5.5 13l-1 2M8.5 13l-1 2M14 13l-1 2M17 13l-1 2" />
    </svg>
  );
}
