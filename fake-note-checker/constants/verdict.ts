import type { IoniconName } from '../types/icons';
import type { ScanVerdict, SecurityCheckId, SecurityCheckStatus } from '../types/scan';
import { colors } from './theme';

type VerdictStyle = {
  label: string;
  headline: string;
  color: string;
  icon: IoniconName;
};

export const VERDICT_STYLES: Record<ScanVerdict, VerdictStyle> = {
  authentic: {
    label: 'Authentique',
    headline: 'Probablement authentique',
    color: colors.accent,
    icon: 'checkmark-circle',
  },
  suspect: {
    label: 'Suspect',
    headline: 'Probablement suspect',
    color: colors.danger,
    icon: 'alert-circle',
  },
  unrecognized: {
    label: 'Non reconnu',
    headline: 'Billet non reconnu',
    color: colors.textMuted,
    icon: 'help-circle',
  },
};

export const CHECK_LABELS: Record<SecurityCheckId, { label: string; icon: IoniconName }> = {
  securityThread: { label: 'Fil de sécurité', icon: 'barcode-outline' },
  watermark: { label: 'Filigrane', icon: 'water-outline' },
  texture: { label: 'Texture', icon: 'finger-print-outline' },
  colors: { label: 'Couleurs', icon: 'color-palette-outline' },
};

export const CHECK_STATUS_STYLES: Record<SecurityCheckStatus, { label: string; color: string }> = {
  ok: { label: 'Conforme', color: colors.accent },
  review: { label: 'À vérifier', color: colors.warning },
};
