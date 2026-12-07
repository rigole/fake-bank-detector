import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../constants/theme';

type Glow = {
  id: string;
  color: string;
  // position du centre et rayon, en fraction de la largeur ou hauteur de l'écran
  x: number;
  y: number;
  radius: number;
  opacity: number;
};

const GLOWS: readonly Glow[] = [
  { id: 'glowTop', color: colors.glowGreen, x: 0.95, y: 0.05, radius: 0.75, opacity: 0.22 },
  { id: 'glowMiddle', color: colors.glowBlue, x: 0.0, y: 0.5, radius: 0.9, opacity: 0.22 },
  { id: 'glowBottom', color: colors.glowGreen, x: 0.9, y: 0.98, radius: 0.65, opacity: 0.12 },
];

export default function AmbientBackground() {
  const { width, height } = useWindowDimensions();

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.base]}>
      <Svg width={width} height={height}>
        <Defs>
          {GLOWS.map(({ id, color, opacity }) => (
            <RadialGradient key={id} id={id} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={color} stopOpacity={opacity} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {GLOWS.map(({ id, x, y, radius }) => (
          <Circle
            key={id}
            cx={x * width}
            cy={y * height}
            r={radius * width}
            fill={`url(#${id})`}
          />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: colors.background },
});
