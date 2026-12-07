import { StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { colors, fontSize, fonts, radius, spacing } from '../constants/theme';
import type { IoniconName } from '../types/icons';

type Props = {
  label: string;
  icon?: IoniconName;
  iconColor?: string;
};

export default function GlassPill({ label, icon, iconColor = colors.text }: Props) {
  return (
    <GlassCard strong style={styles.pill}>
      {icon && <Ionicons name={icon} size={16} color={iconColor} />}
      <Text style={styles.label}>{label}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  label: { color: colors.text, fontSize: fontSize.sm, fontFamily: fonts.medium },
});
