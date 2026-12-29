import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

export function ValveGateIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 8.5v7a1 1 0 0 0 1.5.85l5.5-3.5a1 1 0 0 0 0-1.7L5.5 7.65A1 1 0 0 0 4 8.5Z" />
      <path d="M20 8.5v7a1 1 0 0 1-1.5.85L13 12.85a1 1 0 0 1 0-1.7l5.5-3.5A1 1 0 0 1 20 8.5Z" />
      <path d="M12 12V4M8.5 4h7" />
    </svg>
  );
}

export function ValveGlobeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9.5v7a1 1 0 0 0 1.5.85l4.5-2.8M20 9.5v7a1 1 0 0 1-1.5.85l-4.5-2.8M4 9.5A1 1 0 0 1 5.5 8.65l4.5 2.8M20 9.5a1 1 0 0 0-1.5-.85l-4.5 2.8" />
      <circle cx="12" cy="13" r="2.25" />
      <path d="M12 10.75V4M8.5 4h7" />
    </svg>
  );
}

export function ValveBallIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9v6a1 1 0 0 0 1.5.85L9.5 13M20 9v6a1 1 0 0 1-1.5.85L14.5 13M4 9a1 1 0 0 1 1.5-.85L9.5 11M20 9a1 1 0 0 0-1.5-.85L14.5 11" />
      <circle cx="12" cy="12" r="2.75" />
      <path d="M12 9.25V6a1 1 0 0 1 1-1h3" />
    </svg>
  );
}

export function ValveCheckIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      {/* Horizontal pipe stubs */}
      <path d="M2 12h3M19 12h3" />
      {/* Classic ISO 14617-8 / ISA-5.1 Check Valve body: two end bars + flapper + seat */}
      <path d="M5 7v10M19 7v10" />
      <path d="M5 17L17.2 7.5" />
      <circle cx="17.2" cy="7.5" r="1.2" />
    </svg>
  );
}

export function ValveButterflyIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 7v10M19 7v10" />
      <path d="M7.5 16.5l3.25-3.25M13.25 10.75L16.5 7.5" />
      <circle cx="12" cy="12" r="1.75" />
    </svg>
  );
}

export function ValveControlIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 13v6a1 1 0 0 0 1.5.85L11 16.5a1 1 0 0 0 0-1.7L5.5 12.15A1 1 0 0 0 4 13Z" />
      <path d="M20 13v6a1 1 0 0 1-1.5.85L13 16.5a1 1 0 0 1 0-1.7l5.5-2.65A1 1 0 0 1 20 13Z" />
      <path d="M12 15.5V9" />
      <path d="M7.5 9h9a4.5 4.5 0 0 0-9 0Z" />
    </svg>
  );
}

export function ValveSafetyReliefIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 14v5a1 1 0 0 0 1.5.85L11 16.5 5.5 13.15A1 1 0 0 0 4 14Z" />
      <path d="M8.5 9.5h5a1 1 0 0 1 .9 1.45L11 16.5l-3.4-5.55a1 1 0 0 1 .9-1.45Z" />
      <path d="M11 16.5h9" />
      <path d="M11 9.5V3M8.5 5.5q2.5.75 5 1.5-2.5.75-5 1.5" />
    </svg>
  );
}

export function ValveNeedleIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9.5v7a1 1 0 0 0 1.5.85l5.5-3.5a1 1 0 0 0 0-1.7L5.5 8.65A1 1 0 0 0 4 9.5Z" />
      <path d="M20 9.5v7a1 1 0 0 1-1.5.85L13 13.85a1 1 0 0 1 0-1.7l5.5-3.5A1 1 0 0 1 20 9.5Z" />
      <path d="M12 11.5V4M9.5 4h5" />
    </svg>
  );
}

export function ValvePlugIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9v6a1 1 0 0 0 1.5.85L10 13.5M20 9v6a1 1 0 0 1-1.5.85L14 13.5M4 9a1 1 0 0 1 1.5-.85L10 10.5M20 9a1 1 0 0 0-1.5-.85L14 10.5" />
      <rect x="10" y="9" width="4" height="6" rx="1.25" />
    </svg>
  );
}

export function ValveDiaphragmIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 11v6a1 1 0 0 0 1.5.85L11 14.5a1 1 0 0 0 0-1.7L5.5 10.15A1 1 0 0 0 4 11Z" />
      <path d="M20 11v6a1 1 0 0 1-1.5.85L13 14.5a1 1 0 0 1 0-1.7l5.5-2.65A1 1 0 0 1 20 11Z" />
      <path d="M7.5 10.5q4.5-4.5 9 0" />
    </svg>
  );
}

export function ValveThreeWayIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 7v6a1 1 0 0 0 1.5.85L11 10.5a1 1 0 0 0 0-1.7L5.5 6.15A1 1 0 0 0 4 7Z" />
      <path d="M20 7v6a1 1 0 0 1-1.5.85L13 10.5a1 1 0 0 1 0-1.7l5.5-2.65A1 1 0 0 1 20 7Z" />
      <path d="M9 19h6a1 1 0 0 0 .85-1.5L12.5 12a1 1 0 0 0-1.7 0L7.5 17.5A1 1 0 0 0 9 19Z" />
    </svg>
  );
}

export function ValveBalancingIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 9.5v7a1 1 0 0 0 1.5.85l5.5-3.5a1 1 0 0 0 0-1.7L5.5 8.65A1 1 0 0 0 4 9.5Z" />
      <path d="M20 9.5v7a1 1 0 0 1-1.5.85L13 13.85a1 1 0 0 1 0-1.7l5.5-3.5A1 1 0 0 1 20 9.5Z" />
      <circle cx="8" cy="5.5" r="1.5" />
      <circle cx="16" cy="5.5" r="1.5" />
      <path d="M8 7v3.5M16 7v3.5" />
    </svg>
  );
}

/**
 * ISO 14617-8 OS&Y (Outside Screw & Yoke) Rising Stem Gate Valve
 */
export function ValveOsyIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 11l8 5-8 5V11z" />
      <path d="M20 11l-8 5 8 5V11z" />
      <path d="M9.5 13.5L10.5 8h3l1 5.5" />
      <line x1="8.5" y1="8" x2="15.5" y2="8" />
      <line x1="12" y1="16" x2="12" y2="3" />
      <line x1="10.8" y1="5.2" x2="13.2" y2="4.4" />
    </svg>
  );
}

/**
 * ISO 14617-6 / 14617-8 Motorized / Solenoid Actuated Valve
 */
export function ValveSolenoidIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 11l8 5-8 5V11z" />
      <path d="M20 11l-8 5 8 5V11z" />
      <line x1="12" y1="16" x2="12" y2="9.5" />
      <rect x="8" y="2.5" width="8" height="7" rx="1" />
      <path d="M10 7.7V4.3l2 2.2 2-2.2v3.4" strokeWidth={1.5} />
    </svg>
  );
}

/**
 * ISO 14617-8 Angle Valve (90° Inlet-to-Bottom Body, Non-Overlapping)
 */
export function ValveAngleIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 7v6a1 1 0 0 0 1.5.85L12 10l-6.5-3.85A1 1 0 0 0 4 7Z" />
      <path d="M9 19h6a1 1 0 0 0 .85-1.5L12 10l-3.85 7.5A1 1 0 0 0 9 19Z" />
      <path d="M12 10V4.5" />
      <path d="M8.5 4.5h7" />
    </svg>
  );
}

/**
 * ISO 14617-8 ESD / Safety Shutdown Valve (Non-Overlapping Single-Stroke)
 */
export function ValveEsdIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 11.5v7a1 1 0 0 0 1.5.85L11 15.85a1 1 0 0 0 0-1.7L5.5 10.65A1 1 0 0 0 4 11.5Z" />
      <path d="M20 11.5v7a1 1 0 0 1-1.5.85L13 15.85a1 1 0 0 1 0-1.7l5.5-3.5A1 1 0 0 1 20 11.5Z" />
      <path d="M12 14v-4" />
      <path d="M12 3l4 3.5-4 3.5-4-3.5Z" />
    </svg>
  );
}

/**
 * ISO 14617-8 Swing Check Valve (Non-Overlapping Single-Stroke)
 */
export function ValveSwingCheckIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 12h3" />
      <path d="M18 12h3" />
      <circle cx="12" cy="12" r="6" />
      <path d="M8.5 8.5l7 7" />
      <circle cx="8.5" cy="8.5" r="1.1" />
    </svg>
  );
}
