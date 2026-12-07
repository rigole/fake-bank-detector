import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fonts, radius, spacing } from '../constants/theme';
import type { IoniconName } from '../types/icons';

type Props = {
  label: string;
  onPress: () => void;
  icon?: IoniconName;
};

export default function PrimaryButton({ label, onPress, icon }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      {icon && <Ionicons name={icon} size={20} color={colors.onAccent} />}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  label: { color: colors.onAccent, fontSize: fontSize.md, fontFamily: fonts.semibold },
});
