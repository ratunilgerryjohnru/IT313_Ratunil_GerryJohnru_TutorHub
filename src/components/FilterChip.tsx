import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export function FilterChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: active ? theme.primary : theme.backgroundSelected },
      ]}
    >
      <Text style={[styles.text, { color: active ? theme.onPrimary : theme.textSecondary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, marginRight: 8 },
  text: { fontWeight: '700' },
});
