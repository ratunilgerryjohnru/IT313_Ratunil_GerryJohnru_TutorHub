import { useMemo } from 'react';
import { SectionList, StyleSheet, Text, View, Alert } from 'react-native';
import { router } from 'expo-router';
import { useBookings, useCancelBooking } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { StatusView } from '@/components/StatusView';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useTheme } from '@/hooks/use-theme';

export default function MyBookingsScreen() {
  const theme = useTheme();
  const bookingsQuery = useBookings();
  const sessionsQuery = useSessions();
  const cancelMutation = useCancelBooking();

  const sections = useMemo(() => {
    const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const sessions = sessionsQuery.data ?? [];
    const grouped = new Map<string, typeof sessions>();
    for (const booking of bookingsQuery.data ?? []) {
      const session = sessions.find((item) => item.id === booking.session_id);
      if (!session) continue;
      const daySessions = grouped.get(session.day) ?? [];
      daySessions.push(session);
      grouped.set(session.day, daySessions);
    }
    return order
      .filter((day) => grouped.has(day))
      .map((day) => ({ title: day, data: grouped.get(day) ?? [] }));
  }, [bookingsQuery.data, sessionsQuery.data]);

  const cancel = (bookingId: number) => {
    Alert.alert('Cancel booking?', 'This session will be removed from My Bookings.', [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => cancelMutation.mutate(bookingId) },
    ]);
  };

  if (sessionsQuery.isLoading || bookingsQuery.isLoading) return <StatusView loading />;
  if (sessionsQuery.error) return <StatusView error={sessionsQuery.error} onRetry={() => void sessionsQuery.refetch()} />;
  if (bookingsQuery.error) return <StatusView error={bookingsQuery.error} onRetry={() => void bookingsQuery.refetch()} />;

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={[styles.list, { backgroundColor: theme.background }]}
      ListEmptyComponent={<StatusView empty="You have no bookings yet." />}
      renderSectionHeader={({ section }) => <Text style={[styles.day, { color: theme.primary }]}>{section.title}</Text>}
      renderItem={({ item }) => {
        const booking = (bookingsQuery.data ?? []).find((entry) => entry.session_id === item.id);
        return (
          <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
            <View style={styles.row}>
              <View style={[styles.initial, { backgroundColor: item.color }]}><Text style={styles.initialText}>{item.subject.charAt(0)}</Text></View>
              <View style={styles.body}>
                <Text style={[styles.subject, { color: theme.text }]}>{item.subject}</Text>
                <Text style={[styles.meta, { color: theme.textSecondary }]}>{item.start_time}-{item.end_time} · {item.room}</Text>
                {booking?.checked_in ? <Text style={[styles.checked, { color: theme.success } ]}>Checked in</Text> : null}
              </View>
            </View>
            <View style={styles.actions}>
              <PrimaryButton label="View" onPress={() => router.push({ pathname: '/session/[id]', params: { id: String(item.id) } })} />
              {booking ? <PrimaryButton label="Cancel" destructive onPress={() => cancel(booking.id)} /> : null}
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, padding: 16 },
  day: { fontWeight: '900', fontSize: 16, marginTop: 8, marginBottom: 8 },
  card: { borderRadius: 14, padding: 12, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  initial: { width: 44, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  initialText: { color: '#FFFFFF', fontWeight: '900', fontSize: 20 },
  body: { flex: 1 },
  subject: { fontWeight: '800', fontSize: 16 },
  meta: { marginTop: 4 },
  checked: { fontWeight: '800', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 10 },
});
