import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import { useBookings, useBookSession } from '@/hooks/useBookings';
import { hasConflict } from '@/utils/hasConflict';
import { useTheme } from '@/hooks/use-theme';

export default function BookSessionScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();
  const bookMutation = useBookSession();
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [studentError, setStudentError] = useState('');
  const [topicError, setTopicError] = useState('');
  const [overrideConflict, setOverrideConflict] = useState(false);

  const session = sessionsQuery.data?.find((item) => item.id === Number(id));
  if (sessionsQuery.isLoading) return <StatusView loading />;
  if (!session) return <StatusView empty="Session not found." />;

  const bookedIds = new Set((bookingsQuery.data ?? []).map((booking) => booking.session_id));
  const bookedSessions = (sessionsQuery.data ?? []).filter((item) => bookedIds.has(item.id));
  const conflict = hasConflict(session, bookedSessions);

  const submit = () => {
    setStudentError(/^\d{10}$/.test(studentId) ? '' : 'Student ID must be exactly 10 digits.');
    setTopicError(topic.trim().length >= 5 ? '' : 'Topic must be at least 5 characters.');
    if (!/^\d{10}$/.test(studentId) || topic.trim().length < 5) return;
    if (conflict && !overrideConflict) {
      setOverrideConflict(true);
      return;
    }
    bookMutation.mutate(
      { session_id: session.id, student_id: studentId, topic: topic.trim() },
      {
        onSuccess: () => {
          Alert.alert('Booking confirmed', `You booked ${session.subject}.`);
          router.back();
        },
        onError: (error) => Alert.alert('Booking failed', error instanceof Error ? error.message : 'Please try again.'),
      }
    );
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.page, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: theme.text }]}>Book {session.subject}</Text>
        <Text style={[styles.meta, { color: theme.textSecondary }]}>{session.day}, {session.start_time}-{session.end_time} · {session.room}</Text>
        {conflict ? (
          <View style={[styles.warning, { backgroundColor: theme.warningBackground, borderColor: theme.warningBorder }]}>
            <Text style={[styles.warningTitle, { color: theme.warningText }]}>Schedule conflict</Text>
            <Text style={[styles.warningText, { color: theme.warningText }]}>This overlaps with {conflict.subject} at {conflict.start_time}-{conflict.end_time}.</Text>
          </View>
        ) : null}
        <FormField label="Student ID" value={studentId} onChangeText={(text) => { setStudentId(text); setStudentError(''); }} placeholder="2023123456" keyboardType="number-pad" error={studentError} />
        <FormField label="Topic" value={topic} onChangeText={(text) => { setTopic(text); setTopicError(''); }} placeholder="What do you need help with?" multiline error={topicError} />
        <PrimaryButton
          label={conflict && !overrideConflict ? 'Book anyway' : 'Confirm booking'}
          onPress={submit}
          disabled={bookMutation.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: 20, gap: 4 },
  title: { fontSize: 22, fontWeight: '900', marginBottom: 4 },
  meta: { marginBottom: 14 },
  warning: { borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 14 },
  warningTitle: { fontWeight: '900' },
  warningText: { marginTop: 4 },
});
