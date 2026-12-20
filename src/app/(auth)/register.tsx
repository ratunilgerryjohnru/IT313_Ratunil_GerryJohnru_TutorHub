import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { signUp } from '@/services/authApi';
import { useTheme } from '@/hooks/use-theme';

export default function RegisterScreen() {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  const submit = async () => {
    if (!email.includes('@')) return setMessage('Enter a valid email.');
    if (password.length < 6) return setMessage('Password must be at least 6 characters.');
    if (password !== confirm) return setMessage('Passwords do not match.');
    setPending(true);
    const result = await signUp(email, password);
    setPending(false);
    if (result.error) return setMessage('Could not create your account. Please try again.');
    setMessage('Account created. Check your email if confirmation is required.');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.page, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <Text style={[styles.title, { color: theme.text }]}>Create account</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Join the CDO Campus tutoring community.</Text>
        <FormField label="Email" value={email} onChangeText={setEmail} placeholder="student@ustp.edu.ph" keyboardType="email-address" />
        <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <FormField label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry />
        {message ? <Text style={[styles.message, { color: theme.danger }]}>{message}</Text> : null}
        <PrimaryButton label="Register" onPress={() => void submit()} disabled={pending} />
        <Pressable onPress={() => router.back()} style={styles.link}><Text style={[styles.linkText, { color: theme.primary }]}>Already have an account? Log in</Text></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 24 },
  card: { borderRadius: 18, padding: 20 },
  title: { fontSize: 24, fontWeight: '900' },
  subtitle: { marginBottom: 20, marginTop: 6 },
  message: { marginBottom: 12 },
  link: { alignItems: 'center', marginTop: 16 },
  linkText: { fontWeight: '700' },
});
