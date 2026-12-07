import { useCallback } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { CameraView } from 'expo-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GlassIconButton from '../components/GlassIconButton';
import GlassPill from '../components/GlassPill';
import ScanFrame from '../components/scan/ScanFrame';
import CaptureButton from '../components/scan/CaptureButton';
import CameraPermissionPrompt from '../components/scan/CameraPermissionPrompt';
import Toast from '../components/Toast';
import { useScanCamera } from '../hooks/useScanCamera';
import { colors, spacing } from '../constants/theme';
import type { ScanVerdict } from '../types/scan';

// Proportions approximatives d'un billet FCFA (hauteur / largeur)
const NOTE_RATIO = 0.5;
// Taille du bouton galerie, reprise par l'espace vide qui centre le bouton de capture
const SIDE_BUTTON_SIZE = 52;
// Hauteur du bouton de capture, pour placer le toast juste au-dessus
const CAPTURE_BUTTON_SIZE = 78;

// Verdict factice transmis à /result avec la photo, tant que le modèle IA n'existe pas
const MOCK_VERDICT: ScanVerdict = 'authentic';
const MOCK_DENOMINATION = 10000;

export default function ScanScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const handleCaptured = useCallback((uri: string) => {
    router.push({
      pathname: '/result',
      params: { uri, verdict: MOCK_VERDICT, denomination: String(MOCK_DENOMINATION) },
    });
  }, []);

  const camera = useScanCamera(handleCaptured);

  const frameWidth = width - spacing.xl * 2;
  const frameHeight = frameWidth * NOTE_RATIO;

  const handleClose = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <View style={styles.container}>
      {camera.status === 'granted' && camera.active && (
        <CameraView
          ref={camera.cameraRef}
          style={StyleSheet.absoluteFill}
          facing="back"
          enableTorch={camera.torch}
          onCameraReady={camera.onCameraReady}
        />
      )}

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <GlassIconButton icon="close" accessibilityLabel="Fermer" onPress={handleClose} />
        {camera.status === 'granted' && (
          <GlassIconButton
            icon={camera.torch ? 'flash' : 'flash-off'}
            accessibilityLabel={camera.torch ? 'Éteindre le flash' : 'Allumer le flash'}
            onPress={camera.toggleTorch}
          />
        )}
      </View>

      {camera.status === 'denied' && <CameraPermissionPrompt onRequest={camera.requestAccess} />}

      {camera.status === 'granted' && (
        <>
          <View style={styles.center}>
            <GlassPill label="Cadre le billet en entier" icon="scan-outline" />
            <ScanFrame width={frameWidth} height={frameHeight} />
            <GlassPill label="Billet à plat, bien éclairé" icon="sunny-outline" />
          </View>

          <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.lg }]}>
            <GlassIconButton
              icon="images-outline"
              accessibilityLabel="Ouvrir la galerie"
              size={SIDE_BUTTON_SIZE}
              disabled
            />
            <CaptureButton
              onPress={camera.capture}
              disabled={camera.capturing || !camera.ready}
            />
            <View style={styles.bottomSpacer} />
          </View>
        </>
      )}

      <Toast
        message={camera.captureError}
        onHide={camera.clearCaptureError}
        bottomOffset={insets.bottom + spacing.lg + CAPTURE_BUTTON_SIZE + spacing.md}
      />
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
