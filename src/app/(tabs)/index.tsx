import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SessionCard } from '@/components/SessionCard';
import { FilterChip } from '@/components/FilterChip';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import { useFilterStore } from '@/store/useFilterStore';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';
import { useTheme } from '@/hooks/use-theme';
import type { Category, TutorSession } from '@/types/tutoring';

const categories: ('All' | Category)[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function SessionsScreen() {
  const theme = useTheme();
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);
  const [refreshing, setRefreshing] = useState(false);

  const bookedIds = useMemo(
    () => new Set((bookingsQuery.data ?? []).map((booking) => booking.session_id)),
    [bookingsQuery.data]
  );
  const bookedSessions = useMemo(
    () => (sessionsQuery.data ?? []).filter((session) => bookedIds.has(session.id)),
    [sessionsQuery.data, bookedIds]
  );
  const filtered = useMemo(
    () => filterSessions(sessionsQuery.data ?? [], query, category),
    [sessionsQuery.data, query, category]
  );

  const openSession = useCallback((sessionId: number) => {
    router.push({ pathname: '/session/[id]', params: { id: String(sessionId) } });
  }, []);

  if (sessionsQuery.isLoading) return <StatusView loading />;
  if (sessionsQuery.error) {
    return (
      <StatusView
        error={sessionsQuery.error}
        onRetry={() => void sessionsQuery.refetch()}
      />
    );
  }

  const refresh = async () => {
    setRefreshing(true);
    await sessionsQuery.refetch();
    await bookingsQuery.refetch();
    setRefreshing(false);
  };

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search subject or tutor"
        placeholderTextColor={theme.textSecondary}
        style={[styles.search, {
          backgroundColor: theme.inputBackground,
          borderColor: theme.border,
          color: theme.text,
        }]}
      />
      <View style={styles.filterRow}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <FilterChip
              label={item}
              active={category === item}
              onPress={() => setCategory(item)}
            />
          )}
        />
        {query || category !== 'All' ? (
          <Text onPress={clear} style={[styles.clear, { color: theme.danger }]}>
            Clear
          </Text>
        ) : null}
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(session) => String(session.id)}
        refreshing={refreshing}
        onRefresh={() => void refresh()}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[styles.count, { color: theme.textSecondary }]}>
            {filtered.length} tutoring session{filtered.length === 1 ? '' : 's'}
          </Text>
        }
        ListEmptyComponent={
          <StatusView empty="No sessions match your search." />
        }
        renderItem={({ item }: { item: TutorSession }) => (
          <SessionCard
            session={item}
            booked={bookedIds.has(item.id)}
            conflict={
              !bookedIds.has(item.id)
              && hasConflict(item, bookedSessions) !== null
            }
            onPress={() => openSession(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    paddingTop: 12,
  },
  search: {
    height: 48,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
  filterRow: {
    marginTop: 10,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
  },
  clear: {
    fontWeight: '800',
    paddingHorizontal: 10,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  count: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },
});
