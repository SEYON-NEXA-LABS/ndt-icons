import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

export function WeldFilletIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M8 17V8.5a1 1 0 0 1 1.7-.7L16.5 17" />
    </svg>
  );
}

export function WeldSquareGrooveIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M9.5 17V7M14.5 17V7" />
    </svg>
  );
}

export function WeldDoubleVIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 12h16" />
      <path d="M8 5l4 7 4-7M8 19l4-7 4 7" />
    </svg>
  );
}

export function WeldBevelGrooveIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M9 17V7M9 17l7-10" />
    </svg>
  );
}

export function WeldUGrooveIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M12 17v-3M8 7v3a4 4 0 0 0 8 0V7" />
    </svg>
  );
}

export function WeldJGrooveIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M9 17V7M9 13.5a4.5 4.5 0 0 0 4.5-4.5V7" />
    </svg>
  );
}

export function WeldFlareVIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <path d="M6 7q4 1 4.5 10M18 7q-4 1-4.5 10" />
    </svg>
  );
}

export function WeldPlugSlotIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17h16" />
      <rect x="7" y="8" width="10" height="9" rx="1.5" />
    </svg>
  );
}

export function WeldSpotIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 12h3.5M16.5 12H20" />
      <circle cx="12" cy="12" r="4.5" />
    </svg>
  );
}

export function WeldSeamIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 12h3.5M16.5 12H20" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M8 10h8M8 14h8" />
    </svg>
  );
}

export function WeldSurfacingIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 16h16" />
      <path d="M6 16a3 3 0 0 1 6 0 3 3 0 0 1 6 0" />
    </svg>
  );
}

export function WeldBackingIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 11h16" />
      <path d="M8 11a4 4 0 0 0 8 0" />
    </svg>
  );
}

export function WeldAllAroundIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 17l5-5h11" />
      <circle cx="9" cy="12" r="3" />
    </svg>
  );
}

export function WeldFieldIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 18l5-5h11" />
      <path d="M9 13V5l5.5 2.5L9 10" />
    </svg>
  );
}

export function WeldFlushContourIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 15h16" />
      <path d="M7 10h10" />
    </svg>
  );
}

export function WeldConvexContourIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 16h16" />
      <path d="M7 12q5-4.5 10 0" />
    </svg>
  );
}

export function WeldConcaveContourIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 16h16" />
      <path d="M7 9q5 4.5 10 0" />
    </svg>
  );
}
