import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

type ErrorBoundaryProps = {
  children: ReactNode;
  theme: ReturnType<typeof useTheme>;
};

class ErrorBoundaryContent extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('TutorHub error boundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={[styles.center, { backgroundColor: this.props.theme.background }]}>
          <Text style={[styles.title, { color: this.props.theme.text }]}>TutorHub needs a restart</Text>
          <Text style={[styles.message, { color: this.props.theme.textSecondary }]}>An unexpected screen error occurred.</Text>
          <Pressable style={[styles.button, { backgroundColor: this.props.theme.primary }]} onPress={() => this.setState({ hasError: false })}><Text style={[styles.buttonText, { color: this.props.theme.onPrimary }]}>Try again</Text></Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

export function ErrorBoundary({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return <ErrorBoundaryContent theme={theme}>{children}</ErrorBoundaryContent>;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '800' },
  message: { marginVertical: 12, textAlign: 'center' },
  button: { borderRadius: 10, paddingHorizontal: 24, height: 48, justifyContent: 'center' },
  buttonText: { fontWeight: '800' },
});
