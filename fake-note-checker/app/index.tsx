import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScanButton from '../components/ScanButton';
import TipCard from '../components/TipCard';
import { colors, fontSize, radius, spacing, fonts } from '../constants/theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const handleScan = () => {
    Alert.alert('Bientôt disponible', "L'écran caméra arrive à l'étape suivante.");
  };

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.appName}>Fake Note Checker</Text>
        <Text style={styles.tagline}>Vérifie un billet FCFA en quelques secondes</Text>
        <View style={styles.badge}>
          <Ionicons name="cloud-offline-outline" size={14} color="#fff" />
          <Text style={styles.badgeText}>Fonctionne hors ligne</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      >
        <ScanButton onPress={handleScan} />

        <Text style={styles.sectionTitle}>Pour un bon scan</Text>
        <View style={styles.tips}>
          <TipCard
            icon="document-outline"
            title="Billet bien à plat"
            description="Lisse les plis et tiens-le entier dans le cadre."
          />
          <TipCard
            icon="square-outline"
            title="Fond uni"
            description="Pose-le sur une surface claire, sans motifs."
          />
          <TipCard
            icon="sunny-outline"
            title="Bonne lumière"
            description="Évite les reflets et les ombres sur le billet."
          />
        </View>

        <Text style={styles.sectionTitle}>Derniers scans</Text>
        <View style={styles.empty}>
          <Ionicons name="time-outline" size={32} color={colors.textMuted} />
          <Text style={styles.emptyText}>Aucun scan pour le moment</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  appName: { color: '#fff', fontSize: fontSize.xl, fontFamily: fonts.bold },
  tagline: { color: '#C9D8E4', fontSize: fontSize.md, fontFamily: fonts.regular, marginTop: spacing.xs },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    fontFamily: fonts.bold,
    gap: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    marginTop: spacing.md,
  },
  badgeText: { color: '#fff', fontSize: fontSize.sm },
  content: { padding: spacing.lg, gap: spacing.md },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontFamily: fonts.regular,
    color: colors.text,
    marginTop: spacing.md,
  },
  tips: { gap: spacing.sm },
  empty: {
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  emptyText: { color: colors.textMuted, fontSize: fontSize.md },
});