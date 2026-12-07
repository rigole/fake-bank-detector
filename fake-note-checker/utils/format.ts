// Espace insécable : empêche « 10 000 FCFA » de se couper en fin de ligne
const NBSP = ' ';

// "10000" -> "10 000 FCFA" (formatage manuel, indépendant du support Intl de l'appareil)
export function formatFcfa(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}FCFA`;
}
