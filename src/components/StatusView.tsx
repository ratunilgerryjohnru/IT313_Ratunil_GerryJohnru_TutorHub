import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useTheme } from '@/hooks/use-theme';

export function StatusView({ loading, error, empty, onRetry }: {
  loading?: boolean;
  error?: Error | null;
  empty?: string;
  onRetry?: () => void;
}) {
  const theme = useTheme();

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={theme.primary} /><Text style={[styles.text, { color: theme.textSecondary }]}>Loading TutorHub...</Text></View>;
  if (error) return <View style={styles.center}><Text style={[styles.title, { color: theme.text }]}>Could not load TutorHub</Text><Text style={[styles.text, { color: theme.textSecondary }]}>{error.message}</Text>{onRetry ? <PrimaryButton label="Retry" onPress={onRetry} /> : null}</View>;
  if (empty) return <View style={styles.center}><Text style={[styles.text, { color: theme.textSecondary }]}>{empty}</Text></View>;
  return null;
}

const styles = StyleSheet.create({
  center: { flex: 1, minHeight: 180, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 17, fontWeight: '800' },
  text: { textAlign: 'center' },
});
