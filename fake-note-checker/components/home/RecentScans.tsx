import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../GlassCard';
import { VERDICT_STYLES } from '../../constants/verdict';
import { colors, fontSize, fonts, spacing } from '../../constants/theme';
import { formatFcfa } from '../../utils/format';
import type { RecentScan } from '../../types/scan';

type Props = { scans: readonly RecentScan[] };

export default function RecentScans({ scans }: Props) {
  return (
    <GlassCard style={styles.card}>
      <Text style={styles.title}>Derniers scans</Text>
      {scans.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="time-outline" size={28} color={colors.textMuted} />
          <Text style={styles.emptyText}>Aucun scan pour le moment</Text>
        </View>
      ) : (
        scans.map((scan) => <ScanRow key={scan.id} scan={scan} />)
      )}
    </GlassCard>
  );
}

function ScanRow({ scan }: { scan: RecentScan }) {
  const verdict = VERDICT_STYLES[scan.verdict];
  return (
    <View style={styles.row}>
      <Ionicons name={verdict.icon} size={26} color={verdict.color} />
      <View style={styles.rowTexts}>
        <Text style={styles.rowTitle}>{formatFcfa(scan.denomination)}</Text>
        <Text style={styles.rowDate}>{scan.scannedAt}</Text>
      </View>
      <Text style={[styles.verdict, { color: verdict.color }]}>{verdict.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.md },
  title: { color: colors.text, fontSize: fontSize.md, fontFamily: fonts.semibold },
  empty: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  emptyText: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.regular },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowTexts: { flex: 1 },
  rowTitle: { color: colors.text, fontSize: fontSize.md, fontFamily: fonts.medium },
  rowDate: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.regular },
  verdict: { fontSize: fontSize.sm, fontFamily: fonts.semibold },
});
