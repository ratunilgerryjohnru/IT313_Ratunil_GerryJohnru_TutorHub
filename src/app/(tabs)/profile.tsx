import { useState } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useProfileStore } from '@/store/useProfileStore';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';
import { isSupabaseConfigured } from '@/services/supabase';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAppColorScheme, useTheme } from '@/hooks/use-theme';
import { useThemePreferenceStore } from '@/store/useThemePreferenceStore';

export default function ProfileScreen() {
  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);
  const { session } = useAuth();
  const theme = useTheme();
  const colorScheme = useAppColorScheme();
  const mode = useThemePreferenceStore((state) => state.mode);
  const setMode = useThemePreferenceStore((state) => state.setMode);
  const [pendingPermission, setPendingPermission] = useState(false);

  const chooseFromLibrary = async () => {
    setPendingPermission(true);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    setPendingPermission(false);
    if (!permission.granted) {
      Alert.alert('Photo access denied', 'Allow photo access in Settings to choose a profile photo.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => void Linking.openSettings() },
      ]);
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const takePhoto = async () => {
    setPendingPermission(true);
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    setPendingPermission(false);
    if (!permission.granted) {
      Alert.alert('Camera denied', 'Allow camera access in Settings to take a photo.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => void Linking.openSettings() },
      ]);
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const logout = async () => {
    await signOut();
  };

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <View style={[styles.avatar, { backgroundColor: theme.avatarBackground }]}>
          {photoUri ? <Image source={{ uri: photoUri }} style={styles.photo} /> : <Text style={[styles.avatarText, { color: theme.avatarText }]}>P</Text>}
        </View>
        <Text style={[styles.email, { color: theme.text }]}>{session?.user.email ?? 'TutorHub demo student'}</Text>
        <Text style={[styles.helper, { color: theme.textSecondary }]}>CDO Campus</Text>
        <View style={[styles.themeRow, { borderColor: theme.border }]}>
          <View style={styles.themeCopy}>
            <Text style={[styles.themeTitle, { color: theme.text }]}>Dark mode</Text>
            <Text style={[styles.themeDescription, { color: theme.textSecondary }]}>
              {mode === 'system' ? 'Follows your device setting' : `${mode === 'dark' ? 'Dark' : 'Light'} appearance enabled`}
            </Text>
          </View>
          <Switch
            accessibilityLabel="Dark mode"
            value={colorScheme === 'dark'}
            onValueChange={(enabled) => setMode(enabled ? 'dark' : 'light')}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor={theme.backgroundElement}
          />
        </View>
        <View style={styles.actions}>
          <PrimaryButton label={pendingPermission ? 'Please wait...' : 'Choose photo'} onPress={() => void chooseFromLibrary()} disabled={pendingPermission} />
          <PrimaryButton label="Take photo" onPress={() => void takePhoto()} disabled={pendingPermission} />
        </View>
        {photoUri ? <Pressable onPress={() => setPhotoUri(null)} style={styles.remove}><Text style={[styles.removeText, { color: theme.danger }]}>Remove photo</Text></Pressable> : null}
        {isSupabaseConfigured ? <PrimaryButton label="Log out" destructive onPress={() => void logout()} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, alignItems: 'center' },
  card: { width: '100%', alignItems: 'center', borderRadius: 18, padding: 20 },
  avatar: { width: 112, height: 112, borderRadius: 56, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photo: { width: 112, height: 112 },
  avatarText: { fontSize: 42, fontWeight: '900' },
  email: { fontWeight: '800', fontSize: 16, marginTop: 14 },
  helper: { marginTop: 4, marginBottom: 18 },
  themeRow: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, paddingVertical: 12, marginBottom: 18 },
  themeCopy: { flex: 1, marginRight: 12 },
  themeTitle: { fontSize: 15, fontWeight: '800' },
  themeDescription: { marginTop: 3, fontSize: 13 },
  actions: { width: '100%', gap: 10, marginBottom: 12 },
  remove: { marginBottom: 16 },
  removeText: { fontWeight: '700' },
});
