import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../PrimaryButton';
import { colors, fontSize, fonts, spacing } from '../../constants/theme';

type Props = { onRequest: () => void };

export default function CameraPermissionPrompt({ onRequest }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="camera-outline" size={40} color={colors.textMuted} />
      <Text style={styles.message}>L'accès à la caméra est nécessaire pour scanner un billet</Text>
      <View style={styles.button}>
        <PrimaryButton label="Autoriser la caméra" icon="camera" onPress={onRequest} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  message: {
    color: colors.textSoft,
    fontSize: fontSize.md,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  button: { alignSelf: 'stretch', marginTop: spacing.sm },
});
