import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBookings } from '@/hooks/useBookings';
import { useTheme } from '@/hooks/use-theme';

export default function TabsLayout() {
  const { data: bookings } = useBookings();
  const count = bookings?.length ?? 0;
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.backgroundElement },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: theme.background },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.backgroundElement,
          borderTopColor: theme.border,
          height: 72,
          paddingTop: 8,
          paddingBottom: 8,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Sessions', tabBarIcon: ({ size, focused }) => <Ionicons name="people-outline" color={focused ? theme.primary : theme.textSecondary} size={size} /> }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarBadge: count > 0 ? count : undefined, tabBarIcon: ({ size, focused }) => <Ionicons name="calendar-outline" color={focused ? theme.primary : theme.textSecondary} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ size, focused }) => <Ionicons name="person-circle-outline" color={focused ? theme.primary : theme.textSecondary} size={size} /> }} />
    </Tabs>
  );
}
