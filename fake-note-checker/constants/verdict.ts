import type { IoniconName } from '../types/icons';
import type { ScanVerdict } from '../types/scan';
import { colors } from './theme';

type VerdictStyle = {
  label: string;
  color: string;
  icon: IoniconName;
};

export const VERDICT_STYLES: Record<ScanVerdict, VerdictStyle> = {
  authentic: { label: 'Authentique', color: colors.accent, icon: 'checkmark-circle' },
  suspect: { label: 'Suspect', color: colors.danger, icon: 'alert-circle' },
  unrecognized: { label: 'Non reconnu', color: colors.textMuted, icon: 'help-circle' },
};
