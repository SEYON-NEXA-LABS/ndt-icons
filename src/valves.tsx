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
      <path d="M4 7v10M20 7v10" />
      <path d="M4 8l16 8" />
      <path d="M16.5 16.5 20 16l-1.5-3.25" />
    </svg>
  );
}

export function ValveButterflyIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 7v10M19 7v10" />
      <path d="M7.5 16.5l9-9" />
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
