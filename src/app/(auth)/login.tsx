import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { signIn } from '@/services/authApi';
import { useTheme } from '@/hooks/use-theme';

export default function LoginScreen() {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  const submit = async () => {
    setEmailError(email.includes('@') ? '' : 'Enter a valid email.');
    setPasswordError(password.length >= 6 ? '' : 'Password must be at least 6 characters.');
    setMessage('');
    if (!email.includes('@') || password.length < 6) return;
    setPending(true);
    const result = await signIn(email, password);
    setPending(false);
    if (result.error) {
      setMessage(result.error.message.includes('Invalid') ? 'Email or password is incorrect.' : 'Could not sign in. Please try again.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.page, { backgroundColor: theme.background }]}>
      <View style={styles.brand}>
        <View style={[styles.logo, { backgroundColor: theme.primary }]}><Text style={[styles.logoText, { color: theme.onPrimary }]}>T</Text></View>
        <Text style={[styles.title, { color: theme.text }]}>TutorHub</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>CDO Campus peer tutoring</Text>
      </View>
      <View style={[styles.form, { backgroundColor: theme.backgroundElement }]}>
        <FormField label="Email" value={email} onChangeText={setEmail} placeholder="student@ustp.edu.ph" keyboardType="email-address" error={emailError} />
        <FormField label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry error={passwordError} />
        {message ? <Text style={[styles.message, { color: theme.danger, backgroundColor: theme.dangerBackground }]}>{message}</Text> : null}
        <PrimaryButton label="Log in" onPress={() => void submit()} disabled={pending} />
        <Pressable onPress={() => router.push('/(auth)/register')} style={styles.link}>
          <Text style={{ color: theme.textSecondary }}>New to TutorHub? <Text style={[styles.linkStrong, { color: theme.primary }]}>Create account</Text></Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 24 },
  brand: { alignItems: 'center', marginBottom: 30 },
  logo: { width: 74, height: 74, borderRadius: 20, backgroundColor: '#172554', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  logoText: { fontSize: 38, fontWeight: '900' },
  title: { fontSize: 28, fontWeight: '900' },
  subtitle: { marginTop: 5 },
  form: { borderRadius: 18, padding: 18 },
  message: { borderRadius: 8, padding: 10, marginBottom: 12 },
  link: { alignItems: 'center', marginTop: 16 },
  linkStrong: { fontWeight: '800' },
});
