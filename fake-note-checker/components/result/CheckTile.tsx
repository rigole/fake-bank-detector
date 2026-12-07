import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../GlassCard';
import { CHECK_LABELS, CHECK_STATUS_STYLES } from '../../constants/verdict';
import { colors, fontSize, fonts, radius, spacing } from '../../constants/theme';
import type { SecurityCheck } from '../../types/scan';

type Props = { check: SecurityCheck };

export default function CheckTile({ check }: Props) {
  const { label, icon } = CHECK_LABELS[check.id];
  const status = CHECK_STATUS_STYLES[check.status];
  return (
    <GlassCard style={styles.card}>
      <Ionicons name={icon} size={22} color={colors.textSoft} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.statusRow}>
        <View style={[styles.dot, { backgroundColor: status.color }]} />
        <Text style={[styles.status, { color: status.color }]}>{status.label}</Text>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flexBasis: '47%', flexGrow: 1, padding: spacing.md, gap: spacing.xs },
  label: { color: colors.text, fontSize: fontSize.md, fontFamily: fonts.medium, marginTop: spacing.xs },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
  status: { fontSize: fontSize.sm, fontFamily: fonts.semibold },
});
