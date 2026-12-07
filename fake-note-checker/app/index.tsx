import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AmbientBackground from '../components/AmbientBackground';
import HomeHeader from '../components/home/HomeHeader';
import ScanHeroCard from '../components/home/ScanHeroCard';
import StatTile from '../components/home/StatTile';
import RecentScans from '../components/home/RecentScans';
import TipCard from '../components/home/TipCard';
import { spacing } from '../constants/theme';
import type { RecentScan } from '../types/scan';

// Données factices : le modèle IA et l'historique ne sont pas encore branchés
const MOCK_RECENT_SCANS: readonly RecentScan[] = [
  { id: '1', denomination: 10000, scannedAt: "Aujourd'hui, 14:32", verdict: 'authentic' },
  { id: '2', denomination: 2000, scannedAt: 'Hier, 18:05', verdict: 'suspect' },
];
const MOCK_WEEKLY_SCANS = 12;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <AmbientBackground />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.lg },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />
        <ScanHeroCard onPress={() => router.push('/scan')} />
        <View style={styles.tilesRow}>
          <StatTile label="Statut" value="Hors ligne" caption="Prêt" showDot />
          <StatTile label="Scans" value={String(MOCK_WEEKLY_SCANS)} caption="cette semaine" />
        </View>
        <RecentScans scans={MOCK_RECENT_SCANS} />
        <TipCard title="Conseil" description="Fond uni, billet à plat" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, gap: spacing.md },
  tilesRow: { flexDirection: 'row', gap: spacing.md },
});
