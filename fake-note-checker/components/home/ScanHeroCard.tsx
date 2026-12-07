import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fonts, radius, spacing } from '../../constants/theme';

type Props = { onPress: () => void };

export default function ScanHeroCard({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Scanner un billet"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name="scan-outline" size={30} color={colors.accent} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>Scanner un billet</Text>
        <Text style={styles.subtitle}>500 à 10 000 FCFA</Text>
      </View>
      <Ionicons name="arrow-forward" size={24} color={colors.onAccent} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    minHeight: 132,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.onAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: { flex: 1 },
  title: { color: colors.onAccent, fontSize: fontSize.lg, fontFamily: fonts.bold },
  subtitle: { color: colors.onAccent, fontSize: fontSize.sm, fontFamily: fonts.medium, opacity: 0.75 },
});
