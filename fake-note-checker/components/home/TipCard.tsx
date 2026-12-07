import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fonts, radius, spacing } from '../../constants/theme';

type Props = { title: string; description: string };

export default function TipCard({ title, description }: Props) {
  return (
    <View style={styles.card}>
      <Ionicons name="bulb-outline" size={22} color={colors.accent} />
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
  },
  texts: { flex: 1 },
  title: { color: colors.accent, fontSize: fontSize.md, fontFamily: fonts.semibold },
  description: { color: colors.textSoft, fontSize: fontSize.sm, fontFamily: fonts.regular, marginTop: 2 },
});
