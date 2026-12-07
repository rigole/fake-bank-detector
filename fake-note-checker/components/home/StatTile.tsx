import { StyleSheet, Text, View } from 'react-native';
import GlassCard from '../GlassCard';
import { colors, fontSize, fonts, radius, spacing } from '../../constants/theme';

type Props = {
  label: string;
  value: string;
  caption: string;
  showDot?: boolean;
};

export default function StatTile({ label, value, caption, showDot = false }: Props) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.labelRow}>
        {showDot && <View style={styles.dot} />}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: spacing.md, gap: spacing.xs },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: radius.pill, backgroundColor: colors.accent },
  label: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.medium },
  value: { color: colors.text, fontSize: fontSize.lg, fontFamily: fonts.semibold, marginTop: spacing.xs },
  caption: { color: colors.textSoft, fontSize: fontSize.sm, fontFamily: fonts.regular },
});
