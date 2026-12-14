import * as React from 'react';
import { baseProps, NdtIconProps } from './shared';

export function VesselPressureIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="7" y="4" width="10" height="16" rx="5" />
      <path d="M4 9h3M17 15h3" />
    </svg>
  );
}

export function HeatExchangerShellTubeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h4l2.5-4 3 8 2.5-4h4" />
    </svg>
  );
}

export function StorageTankIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M5 9v8.5A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V9" />
      <path d="M4 9q8-4.5 16 0Z" />
      <path d="M3 19h18" />
    </svg>
  );
}

export function PumpCentrifugalIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="11" cy="12" r="6" />
      <path d="M11 6h8a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-3.5" />
      <path d="M6.5 19h9a1 1 0 0 0 .8-1.6l-1.5-1.4H7.2l-1.5 1.4a1 1 0 0 0 .8 1.6Z" />
    </svg>
  );
}

export function InstrumentFieldIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="10" r="6" />
      <path d="M12 16v5" />
    </svg>
  );
}

export function InstrumentPanelIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="10" r="6" />
      <path d="M6 10h12" />
      <path d="M12 16v5" />
    </svg>
  );
}

export function ThermowellIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="7" r="4" />
      <path d="M12 11v8" />
      <path d="M4 15h16" />
    </svg>
  );
}

export function PressureTapIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <circle cx="12" cy="7" r="4" />
      <path d="M12 7l2-1.5" />
      <path d="M12 11v6M4 17h16" />
    </svg>
  );
}

export function InjectionQuillIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M4 15h16M4 19h16" />
      <path d="M9 5h6M12 5v11.5l2 1" />
    </svg>
  );
}

export function CorrosionProbeIcon({ size = 24, ...props }: NdtIconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="9.5" y="4" width="5" height="4" rx="1.25" />
      <path d="M11 8v8M13 8v8" />
      <path d="M4 14h16" />
    </svg>
  );
}
