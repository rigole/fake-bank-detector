import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { colors, fontSize, fonts, radius, spacing } from '../constants/theme';

const DISPLAY_DURATION_MS = 3000;

type Props = {
  // null = aucun toast affiché
  message: string | null;
  onHide: () => void;
  bottomOffset?: number;
};

export default function Toast({ message, onHide, bottomOffset = spacing.xl }: Props) {
  useEffect(() => {
    if (message === null) return;
    const timer = setTimeout(onHide, DISPLAY_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, onHide]);

  if (message === null) return null;

  return (
    <Animated.View
      entering={FadeInDown}
      exiting={FadeOutDown}
      pointerEvents="none"
      style={[styles.wrapper, { bottom: bottomOffset }]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <GlassCard strong style={styles.toast}>
        <Ionicons name="alert-circle" size={18} color={colors.warning} />
        <Text style={styles.message}>{message}</Text>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: spacing.lg, right: spacing.lg, alignItems: 'center' },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + spacing.xs,
    borderRadius: radius.pill,
  },
  message: { flexShrink: 1, color: colors.text, fontSize: fontSize.sm, fontFamily: fonts.medium },
});
