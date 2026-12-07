import { useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassIconButton from '../components/GlassIconButton';
import GlassPill from '../components/GlassPill';
import CameraPlaceholder from '../components/scan/CameraPlaceholder';
import ScanFrame from '../components/scan/ScanFrame';
import CaptureButton from '../components/scan/CaptureButton';
import { colors, spacing } from '../constants/theme';
import type { ScanVerdict } from '../types/scan';

// Proportions approximatives d'un billet FCFA (hauteur / largeur)
const NOTE_RATIO = 0.5;
// Taille du bouton galerie, reprise par l'espace vide qui centre le bouton de capture
const SIDE_BUTTON_SIZE = 52;

// Résultat factice transmis à /result tant que le modèle IA n'existe pas
const MOCK_VERDICT: ScanVerdict = 'authentic';
const MOCK_DENOMINATION = 10000;

export default function ScanScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [flashOn, setFlashOn] = useState(false);

  const frameWidth = width - spacing.xl * 2;
  const frameHeight = frameWidth * NOTE_RATIO;

  const handleClose = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  // La caméra n'est pas branchée : la capture ouvre directement un résultat factice.
  // replace : le retour depuis le résultat ramène à l'accueil, pas à la caméra
  const handleCapture = () =>
    router.replace({
      pathname: '/result',
      params: { verdict: MOCK_VERDICT, denomination: String(MOCK_DENOMINATION) },
    });

  return (
    <View style={styles.container}>
      <CameraPlaceholder />

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <GlassIconButton icon="close" accessibilityLabel="Fermer" onPress={handleClose} />
        <GlassIconButton
          icon={flashOn ? 'flash' : 'flash-off'}
          accessibilityLabel={flashOn ? 'Éteindre le flash' : 'Allumer le flash'}
          onPress={() => setFlashOn((on) => !on)}
        />
      </View>

      <View style={styles.center}>
        <GlassPill label="Cadre le billet en entier" icon="scan-outline" />
        <ScanFrame width={frameWidth} height={frameHeight} />
        <GlassPill label="Bonne lumière, billet net" icon="checkmark-circle" iconColor={colors.accent} />
      </View>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.lg }]}>
        <GlassIconButton
          icon="images-outline"
          accessibilityLabel="Ouvrir la galerie"
          size={SIDE_BUTTON_SIZE}
          disabled
        />
        <CaptureButton onPress={handleCapture} />
        <View style={styles.bottomSpacer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundDeep },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  bottomSpacer: { width: SIDE_BUTTON_SIZE },
});
