import { useMemo } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AmbientBackground from '../components/AmbientBackground';
import GlassIconButton from '../components/GlassIconButton';
import PrimaryButton from '../components/PrimaryButton';
import ScoreRing from '../components/result/ScoreRing';
import VerdictBadge from '../components/result/VerdictBadge';
import CheckTile from '../components/result/CheckTile';
import { getMockResult } from '../data/mockResults';
import { VERDICT_STYLES } from '../constants/verdict';
import { colors, fontSize, fonts, radius, spacing } from '../constants/theme';
import { formatFcfa } from '../utils/format';
import { isScanVerdict } from '../types/scan';

type Params = { verdict?: string; denomination?: string; uri?: string };

export default function ResultScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<Params>();

  const result = useMemo(() => {
    const verdict = isScanVerdict(params.verdict) ? params.verdict : 'unrecognized';
    const parsed = Number(params.denomination);
    const denomination = Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    return getMockResult(verdict, denomination);
  }, [params.verdict, params.denomination]);

  const verdictStyle = VERDICT_STYLES[result.verdict];
  // photo prise sur l'écran de scan ; absente si on arrive ici autrement
  const photoUri = typeof params.uri === 'string' && params.uri.length > 0 ? params.uri : null;

  // Le scan reste dans la pile sous le résultat (index → scan → result) :
  // la croix revient directement à l'accueil, « Nouveau scan » revient au scan existant
  const handleClose = () => router.dismissTo('/');

  const handleNewScan = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/scan');
  };

  return (
    <View style={styles.container}>
      <AmbientBackground />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.sm }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <GlassIconButton icon="close" accessibilityLabel="Retour à l'accueil" onPress={handleClose} />
          <Text style={styles.title}>Résultat</Text>
          <View style={styles.topBarSpacer} />
        </View>

        {photoUri !== null && (
          <Image
            source={{ uri: photoUri }}
            style={styles.photo}
            resizeMode="cover"
            accessibilityLabel="Photo du billet scanné"
          />
        )}

        <ScoreRing score={result.score} color={verdictStyle.color} />
        <View style={styles.verdictBlock}>
          <VerdictBadge verdict={result.verdict} />
          {result.denomination !== null && (
            <Text style={styles.denomination}>Billet de {formatFcfa(result.denomination)}</Text>
          )}
        </View>

        <View style={styles.checksGrid}>
          {result.checks.map((check) => (
            <CheckTile key={check.id} check={check} />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <View style={styles.disclaimer}>
          <Ionicons name="information-circle-outline" size={18} color={colors.textMuted} />
          <Text style={styles.disclaimerText}>
            Résultat indicatif. Vérifie aussi les éléments de sécurité du billet.
          </Text>
        </View>
        <PrimaryButton label="Nouveau scan" icon="scan-outline" onPress={handleNewScan} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.lg },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topBarSpacer: { width: 44 },
  title: { color: colors.text, fontSize: fontSize.lg, fontFamily: fonts.semibold },
  // miniature au format billet (2:1), centrée sur la zone du cadre
  photo: {
    width: 200,
    height: 100,
    alignSelf: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  verdictBlock: { alignItems: 'center', gap: spacing.sm },
  denomination: { color: colors.textSoft, fontSize: fontSize.md, fontFamily: fonts.regular },
  checksGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
    backgroundColor: colors.background,
  },
  disclaimer: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  disclaimerText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: fontSize.sm,
    fontFamily: fonts.regular,
  },
});
