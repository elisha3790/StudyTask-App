import { View, TextInput, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';

interface CustomInputProps {
  icon?: React.ReactNode;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address';
}

export default function CustomInput({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  multiline,
  keyboardType,
}: CustomInputProps) {
  return (
    <View style={[styles.container, multiline && styles.multilineContainer]}>
      {icon && <View style={styles.iconBox}>{icon}</View>}
      <TextInput
        style={[styles.input, multiline && styles.multilineInput, icon ? null : styles.inputNoIcon]}
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.inputBackground,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  multilineContainer: {
    minHeight: 100,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    height: 48,
  },
  inputNoIcon: {
    paddingLeft: Spacing.md,
  },
  multilineInput: {
    minHeight: 100,
    paddingTop: Spacing.md,
    height: 'auto',
  },
});
