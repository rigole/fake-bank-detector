import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius } from '../../constants/theme';

const OUTER_SIZE = 78;
const INNER_SIZE = 62;

type Props = { onPress: () => void };

export default function CaptureButton({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Prendre la photo du billet"
      style={({ pressed }) => [styles.outer, pressed && styles.pressed]}
    >
      <View style={styles.inner} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: OUTER_SIZE,
    height: OUTER_SIZE,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: INNER_SIZE,
    height: INNER_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  pressed: { transform: [{ scale: 0.94 }] },
});
