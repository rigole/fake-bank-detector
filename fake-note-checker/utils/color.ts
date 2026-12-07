// "#2BE3A1" + 0.15 -> "#2BE3A126" (couleur hexadécimale à 6 chiffres uniquement)
export function withAlpha(hex: string, alpha: number): string {
  const clamped = Math.min(1, Math.max(0, alpha));
  const suffix = Math.round(clamped * 255).toString(16).padStart(2, '0').toUpperCase();
  return `${hex}${suffix}`;
}
