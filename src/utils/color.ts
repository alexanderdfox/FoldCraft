/**
 * Adjusts a hex color lightness by a relative shade factor (-0.4 to +0.4)
 * to create realistic layered paper shading.
 */
export function adjustShade(hex: string, amount = 0): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;

  const num = parseInt(clean, 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;

  const shift = (c: number) => {
    if (amount >= 0) {
      return Math.round(c + (255 - c) * amount);
    }
    return Math.round(c * (1 + amount));
  };

  const clamp = (v: number) => Math.max(0, Math.min(255, v));

  const nr = clamp(shift(r)).toString(16).padStart(2, '0');
  const ng = clamp(shift(g)).toString(16).padStart(2, '0');
  const nb = clamp(shift(b)).toString(16).padStart(2, '0');

  return `#${nr}${ng}${nb}`;
}

export function polygonCentroid(points: [number, number][]): [number, number] {
  if (points.length === 0) return [100, 100];
  let sx = 0;
  let sy = 0;
  for (const [x, y] of points) {
    sx += x;
    sy += y;
  }
  return [sx / points.length, sy / points.length];
}
