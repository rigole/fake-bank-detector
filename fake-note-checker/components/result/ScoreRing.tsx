import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { colors, fontSize, fonts } from '../../constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 180;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const FILL_DURATION_MS = 1200;

type Props = {
  // score sur 100, null quand le billet n'est pas reconnu
  score: number | null;
  color: string;
};

export default function ScoreRing({ score, color }: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    const target = score === null ? 0 : Math.min(100, Math.max(0, score)) / 100;
    progress.value = withTiming(target, {
      duration: FILL_DURATION_MS,
      easing: Easing.out(Easing.cubic),
    });
    return () => cancelAnimation(progress);
  }, [score, progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={score === null ? 'Score indisponible' : `Score de ${score} sur 100`}
    >
      <Svg width={SIZE} height={SIZE} style={styles.svg}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.glassBorder}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          animatedProps={animatedProps}
          fill="none"
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.score}>{score === null ? '–' : score}</Text>
        <Text style={styles.outOf}>/100</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: SIZE, height: SIZE, alignSelf: 'center' },
  // l'anneau démarre en haut plutôt qu'à droite
  svg: { transform: [{ rotate: '-90deg' }] },
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  score: { color: colors.text, fontSize: 48, fontFamily: fonts.bold, lineHeight: 56 },
  outOf: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.medium },
});
