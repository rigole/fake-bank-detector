import { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors, radius } from '../../constants/theme';

const CORNER_SIZE = 32;
const CORNER_THICKNESS = 4;
const LINE_HEIGHT = 2;
const SWEEP_DURATION_MS = 2200;

type Props = { width: number; height: number };

const CORNERS: readonly ViewStyle[] = [
  { top: 0, left: 0, borderTopWidth: CORNER_THICKNESS, borderLeftWidth: CORNER_THICKNESS, borderTopLeftRadius: radius.sm },
  { top: 0, right: 0, borderTopWidth: CORNER_THICKNESS, borderRightWidth: CORNER_THICKNESS, borderTopRightRadius: radius.sm },
  { bottom: 0, left: 0, borderBottomWidth: CORNER_THICKNESS, borderLeftWidth: CORNER_THICKNESS, borderBottomLeftRadius: radius.sm },
  { bottom: 0, right: 0, borderBottomWidth: CORNER_THICKNESS, borderRightWidth: CORNER_THICKNESS, borderBottomRightRadius: radius.sm },
];

export default function ScanFrame({ width, height }: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: SWEEP_DURATION_MS, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
    return () => cancelAnimation(progress);
  }, [progress]);

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: progress.value * (height - LINE_HEIGHT) }],
  }));

  return (
    <View pointerEvents="none" style={{ width, height }}>
      {CORNERS.map((corner, index) => (
        <View key={index} style={[styles.corner, corner]} />
      ))}
      <Animated.View style={[styles.line, lineStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: colors.accent,
  },
  line: {
    position: 'absolute',
    top: 0,
    left: CORNER_THICKNESS * 2,
    right: CORNER_THICKNESS * 2,
    height: LINE_HEIGHT,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
});
