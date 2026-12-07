// Remplace la vraie caméra, qui demande un development build
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fonts, spacing } from '../../constants/theme';

export default function CameraPlaceholder() {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.container]}>
      <Ionicons name="camera-outline" size={32} color={colors.textMuted} />
      <Text style={styles.label}>Aperçu caméra</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundDeep,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  label: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.regular },
});
