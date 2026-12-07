import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius } from '../constants/theme';

type Props = PropsWithChildren<{
  strong?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export default function GlassCard({ strong = false, style, children }: Props) {
  return (
    <View style={[styles.card, style]}>
      {/* couche 1 : flou */}
      <BlurView
        intensity={25}
        tint="dark"
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      {/* couche 2 : teinte translucide */}
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, strong ? styles.tintStrong : styles.tint]}
      />
      {/* couche 3 : contenu */}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  tint: { backgroundColor: colors.glass },
  tintStrong: { backgroundColor: colors.glassStrong },
});
