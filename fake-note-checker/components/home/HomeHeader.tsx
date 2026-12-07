import { StyleSheet, Text, View } from 'react-native';
import GlassIconButton from '../GlassIconButton';
import { colors, fontSize, fonts } from '../../constants/theme';

export default function HomeHeader() {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.greeting}>Bonjour</Text>
        <Text style={styles.title}>Fake Note Checker</Text>
      </View>
      <GlassIconButton icon="settings-outline" accessibilityLabel="Réglages" />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  greeting: { color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fonts.medium },
  title: { color: colors.text, fontSize: fontSize.xl, fontFamily: fonts.bold },
});
