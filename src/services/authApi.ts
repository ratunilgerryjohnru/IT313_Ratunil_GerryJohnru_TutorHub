import { supabase } from '@/services/supabase';

export async function signIn(email: string, password: string) {
  if (!supabase) return { user: null, error: new Error('Supabase is not configured.') };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { user: data.user, error };
}

export async function signUp(email: string, password: string) {
  if (!supabase) return { user: null, error: new Error('Supabase is not configured.') };
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { user: data.user, error };
}

export async function signOut() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}
