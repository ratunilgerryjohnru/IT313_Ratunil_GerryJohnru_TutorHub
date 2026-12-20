import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  multiline?: boolean;
};

export function FormField(props: Props) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>{props.label}</Text>
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        keyboardType={props.keyboardType}
        secureTextEntry={props.secureTextEntry}
        multiline={props.multiline}
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: props.error ? theme.danger : theme.border,
            color: theme.text,
          },
          props.multiline && styles.multiline,
        ]}
      />
      {props.error ? <Text style={[styles.error, { color: theme.danger }]}>{props.error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '700', marginBottom: 7 },
  input: { height: 50, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12 },
  multiline: { height: 84, textAlignVertical: 'top', paddingTop: 12 },
  error: { marginTop: 5, fontSize: 12 },
});
