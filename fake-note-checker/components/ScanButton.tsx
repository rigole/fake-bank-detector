import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, radius, spacing, fonts } from '../constants/theme';

type Props = { onPress: () => void };

export default function ScanButton({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel="Scanner un billet"
    >
      <Ionicons name="scan-outline" size={28} color="#fff" />
      <Text style={styles.label}>Scanner un billet</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  label: { color: '#fff', fontSize: fontSize.lg, fontFamily: fonts.bold },
});

