import { useCallback, useRef, useState } from 'react';
import { Linking } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCameraPermissions, type CameraView } from 'expo-camera';

export type CameraPermissionStatus = 'loading' | 'denied' | 'granted';

const CAPTURE_ERROR_MESSAGE = "La photo n'a pas pu être prise, réessaie";

export function useScanCamera(onCaptured: (uri: string) => void) {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [torch, setTorch] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);
  // la ref bloque un second appui avant même que l'état `capturing` soit rendu
  const capturingRef = useRef(false);
  // lue après la prise de vue : l'écran a pu perdre le focus pendant l'attente
  const activeRef = useRef(false);

  // Un seul aperçu actif : la caméra est démontée dès que l'écran perd le focus
  useFocusEffect(
    useCallback(() => {
      activeRef.current = true;
      setActive(true);
      return () => {
        activeRef.current = false;
        setActive(false);
        setReady(false);
        setTorch(false);
        setCaptureError(null);
      };
    }, []),
  );

  const status: CameraPermissionStatus =
    permission === null ? 'loading' : permission.granted ? 'granted' : 'denied';

  const requestAccess = useCallback(async () => {
    // Refus définitif : le système ne repropose plus la demande, on ouvre les réglages
    if (permission && !permission.canAskAgain) {
      await Linking.openSettings();
      return;
    }
    await requestPermission();
  }, [permission, requestPermission]);

  const onCameraReady = useCallback(() => setReady(true), []);
  const toggleTorch = useCallback(() => setTorch((on) => !on), []);

  const capture = useCallback(async () => {
    const camera = cameraRef.current;
    if (capturingRef.current || !camera || !ready) return;
    capturingRef.current = true;
    setCapturing(true);
    try {
      const photo = await camera.takePictureAsync({ quality: 1 });
      // l'utilisateur a quitté l'écran pendant la prise : on n'ouvre pas le résultat
      if (activeRef.current) onCaptured(photo.uri);
    } catch (error: unknown) {
      console.warn('Échec de la prise de vue', error);
      if (activeRef.current) setCaptureError(CAPTURE_ERROR_MESSAGE);
    } finally {
      capturingRef.current = false;
      setCapturing(false);
    }
  }, [ready, onCaptured]);

  const clearCaptureError = useCallback(() => setCaptureError(null), []);

  return {
    cameraRef,
    status,
    requestAccess,
    active,
    ready,
    onCameraReady,
    torch,
    toggleTorch,
    capturing,
    capture,
    captureError,
    clearCaptureError,
  };
}
