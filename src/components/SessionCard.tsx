import React,{ memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutorSession } from '@/types/tutoring';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  session: TutorSession;
  booked: boolean;
  conflict?: boolean;
  onPress: () => void;
};

function SessionCardComponent({ session, booked, conflict = false, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.initial, { backgroundColor: session.color }]}>
        <Text style={styles.initialText}>{session.subject.charAt(0)}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text numberOfLines={1} style={[styles.subject, { color: theme.text }]}>{session.subject}</Text>
          {booked && <Text style={[styles.booked, { color: theme.success, backgroundColor: theme.successBackground }]}>Booked</Text>}
          {conflict && <Text style={[styles.conflict, { color: theme.warningText, backgroundColor: theme.warningBackground }]}>Conflict</Text>}
        </View>
        <Text style={[styles.meta, { color: theme.textSecondary }]}>{session.category} · {session.day} · {session.start_time}-{session.end_time}</Text>
        <Text numberOfLines={2} style={[styles.description, { color: theme.textSecondary }]}>{session.description}</Text>
      </View>
    </Pressable>
  );
}

export const SessionCard = memo(SessionCardComponent);

const styles = StyleSheet.create({
  card: {
    minHeight: 112, flexDirection: 'row', alignItems: 'flex-start',
    borderRadius: 16, padding: 14, marginBottom: 12,
    ...Platform.select({
      ios: { shadowColor: '#0F172A', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
      android: { elevation: 3 },
    }),
  },
  pressed: { opacity: 0.82, transform: [{ scale: 0.995 }] },
  initial: { width: 52, height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  initialText: { color: '#FFFFFF', fontSize: 23, fontWeight: '800' },
  body: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  subject: { flexShrink: 1, fontSize: 16, fontWeight: '800' },
  booked: { fontSize: 11, fontWeight: '800', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  conflict: { fontSize: 11, fontWeight: '800', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  meta: { marginTop: 5, fontSize: 13, fontWeight: '600' },
  description: { marginTop: 7, lineHeight: 17, fontSize: 13 },
});