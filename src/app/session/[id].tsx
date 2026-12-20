import { useState } from 'react';
import { Alert, Linking, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useSessions } from '@/hooks/useSessions';
import { useBookings, useCheckIn } from '@/hooks/useBookings';
import { StatusView } from '@/components/StatusView';
import { PrimaryButton } from '@/components/PrimaryButton';
import { distanceM } from '@/utils/distance';
import { useTheme } from '@/hooks/use-theme';

export default function SessionDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();
  const checkInMutation = useCheckIn();
  const [distanceMessage, setDistanceMessage] = useState('');
  const [reminderId, setReminderId] = useState<string | null>(null);

  const session = sessionsQuery.data?.find((item) => item.id === Number(id));
  const booking = (bookingsQuery.data ?? []).find((item) => item.session_id === Number(id));

  if (sessionsQuery.isLoading) return <StatusView loading />;
  if (!session) return <StatusView empty="Session not found." />;

  const checkIn = async () => {
    setDistanceMessage('');
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) {
      setDistanceMessage('Location permission was refused.');
      Alert.alert('Location denied', 'Allow location access in Settings to check in.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => void Linking.openSettings() },
      ]);
      return;
    }
    const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    const distance = distanceM(location.coords.latitude, location.coords.longitude, session.lat, session.lng);
    if (distance > 200) {
      setDistanceMessage(`You are ${Math.round(distance)} m away. Move within 200 m of the room.`);
      return;
    }
    if (booking) checkInMutation.mutate({ id: booking.id, checkedIn: true });
  };

  const remind = async () => {
    if (reminderId) {
      await Notifications.cancelScheduledNotificationAsync(reminderId);
      setReminderId(null);
      return;
    }
    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Notification denied', 'Allow notifications in Settings to set reminders.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => void Linking.openSettings() },
      ]);
      return;
    }
    const idScheduled = await Notifications.scheduleNotificationAsync({
      content: { title: 'TutorHub reminder', body: `${session.subject} · ${session.room}` },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, repeats: false },
    });
    setReminderId(idScheduled);
  };

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      <View style={[styles.hero, { backgroundColor: theme.primary }]}>
        <View style={[styles.initial, { backgroundColor: session.color }]}><Text style={styles.initialText}>{session.subject.charAt(0)}</Text></View>
      </View>
      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <Text style={[styles.subject, { color: theme.text }]}>{session.subject}</Text>
        <Text style={[styles.tutor, { color: theme.textSecondary }]}>{session.tutor}</Text>
        <Text style={[styles.description, { color: theme.text }]}>{session.description}</Text>
        <View style={[styles.info, { borderBottomColor: theme.border }]}><Text style={[styles.label, { color: theme.textSecondary }]}>Schedule</Text><Text style={[styles.value, { color: theme.text }]}>{session.day}, {session.start_time}-{session.end_time}</Text></View>
        <View style={[styles.info, { borderBottomColor: theme.border }]}><Text style={[styles.label, { color: theme.textSecondary }]}>Room</Text><Text style={[styles.value, { color: theme.text }]}>{session.room}</Text></View>
        {booking?.checked_in ? <Text style={[styles.checked, { color: theme.success, backgroundColor: theme.successBackground }]}>Checked in</Text> : null}
        {distanceMessage ? <Text style={[styles.warning, { color: theme.warningText, backgroundColor: theme.warningBackground }]}>{distanceMessage}</Text> : null}
        {booking ? (
          <View style={styles.actions}>
            <PrimaryButton label="Check in" onPress={() => void checkIn()} disabled={checkInMutation.isPending} />
            <PrimaryButton label={reminderId ? 'Cancel reminder' : 'Remind me'} onPress={() => void remind()} />
          </View>
        ) : (
          <PrimaryButton label="Book this session" onPress={() => router.push({ pathname: '/book/[id]', params: { id: String(session.id) } })} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  hero: { height: 180, alignItems: 'center', justifyContent: 'center' },
  initial: { width: 86, height: 86, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  initialText: { color: '#FFFFFF', fontSize: 42, fontWeight: '900' },
  card: { flex: 1, marginTop: -18, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  subject: { fontSize: 24, fontWeight: '900' },
  tutor: { marginTop: 4 },
  description: { lineHeight: 21, marginVertical: 18 },
  info: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, paddingVertical: 12 },
  label: { fontWeight: '700' },
  value: { fontWeight: '700', maxWidth: '65%', textAlign: 'right' },
  checked: { textAlign: 'center', fontWeight: '900', borderRadius: 8, padding: 8, marginTop: 12 },
  warning: { borderRadius: 8, padding: 10, marginTop: 12 },
  actions: { gap: 10, marginTop: 16 },
});
