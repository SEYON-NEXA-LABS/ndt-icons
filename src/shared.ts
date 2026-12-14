import * as React from 'react';

export interface NdtIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const baseProps = (size: number | string = 24): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

/**
 * Serializes a rendered <svg> element and triggers a browser .svg file download.
 */
export function downloadIconAsSvg(svgEl: SVGSVGElement | null, filename = 'ndt-icon.svg') {
  if (!svgEl || typeof window === 'undefined') return;
  const serializer = new XMLSerializer();
  const source = serializer.serializeToString(svgEl);
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.svg') ? filename : `${filename}.svg`;
  a.click();
  URL.revokeObjectURL(url);
}
