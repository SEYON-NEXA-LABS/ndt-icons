import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

/**
 * Pack 3: Industrial Assets & Field Ops (10 Non-Overlapping Single-Stroke Icons)
 */
export function HeatExchangerUbendIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 4v11a7 7 0 0 0 14 0V4" />
      <path d="M9 4v11a3 3 0 0 0 6 0V4" />
      <path d="M3 6h18" />
    </svg>
  );
}

export function HeatExchangerFloatingHeadIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="7" width="14" height="10" rx="1.5" />
      <path d="M17 9h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
      <path d="M6.5 7v10M13.5 7v10" />
      <path d="M8.5 10.5h3M8.5 13.5h3" />
    </svg>
  );
}

export function BoilerTubeWallIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 5h16M4 19h16" />
      <path d="M7 5v14M12 5v14M17 5v14" />
    </svg>
  );
}

export function TankFloatingRoofIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 6v13h16V6" />
      <path d="M4.5 11.5h15" />
      <path d="M7.5 11.5V9M16.5 11.5V9" />
      <path d="M12 11.5v-5l4-1" strokeDasharray="2 2" />
    </svg>
  );
}

export function SphereTankIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="9.5" r="6.5" />
      <path d="M7.5 14l-2 6M16.5 14l2 6M12 16v4" />
    </svg>
  );
}

export function PipelineRiserIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M6 20V8a3 3 0 0 1 3-3h10" />
      <path d="M3 13h3M6 13h13" strokeDasharray="2 2" />
      <path d="M17 3l2 2-2 2" />
    </svg>
  );
}

export function OffshoreJacketIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="6" y="4" width="12" height="4" rx="1" />
      <path d="M8 8l-3 12M16 8l3 12" />
      <path d="M7 13h10M6 17h12" />
    </svg>
  );
}

export function WindTurbineTowerIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="9" r="1.5" />
      <path d="M12 7.5V2.5M10.8 9.9 6.5 12.5M13.2 9.9l4.3 2.6" />
      <path d="M12 10.5V21M8 21h8" />
    </svg>
  );
}

export function DroneRviIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="9" y="10" width="6" height="4" rx="1.2" />
      <path d="M9 11L5.5 8M15 11l3.5-3M9 13l-3.5 3M15 13l3.5 3" />
      <path d="M3 8h5M16 8h5M3 16h5M16 16h5" />
    </svg>
  );
}

export function RopeAccessInspectorIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M8 2v20" />
      <circle cx="14.5" cy="7" r="2" />
      <path d="M14.5 9v5l-2 4M14.5 14l3 4" />
      <path d="M8 10.5h6.5" />
    </svg>
  );
}
