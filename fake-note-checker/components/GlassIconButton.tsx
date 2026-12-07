import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { colors, radius } from '../constants/theme';
import type { IoniconName } from '../types/icons';

type Props = {
  icon: IoniconName;
  accessibilityLabel: string;
  onPress?: () => void;
  size?: number;
  disabled?: boolean;
};

export default function GlassIconButton({
  icon,
  accessibilityLabel,
  onPress,
  size = 44,
  disabled = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <GlassCard strong style={[styles.circle, { width: size, height: size }]}>
        <Ionicons name={icon} size={size * 0.45} color={colors.text} />
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: { borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
});
