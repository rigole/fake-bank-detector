import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VERDICT_STYLES } from '../../constants/verdict';
import { fontSize, fonts, radius, spacing } from '../../constants/theme';
import { withAlpha } from '../../utils/color';
import type { ScanVerdict } from '../../types/scan';

type Props = { verdict: ScanVerdict };

export default function VerdictBadge({ verdict }: Props) {
  const { headline, color, icon } = VERDICT_STYLES[verdict];
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: withAlpha(color, 0.15), borderColor: withAlpha(color, 0.35) },
      ]}
    >
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[styles.label, { color }]}>{headline}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  label: { fontSize: fontSize.md, fontFamily: fonts.semibold },
});
