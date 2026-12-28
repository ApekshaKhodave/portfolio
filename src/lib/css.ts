import type { CSSProperties } from 'react';

/** Typed helper for passing CSS custom properties through React's style prop. */
export function cssVars(values: Record<string, string | number>): CSSProperties {
  return values as CSSProperties;
}
