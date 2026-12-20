import { starterSessions } from '@/data/sessions';
import { isSupabaseConfigured, supabase } from '@/services/supabase';
import type { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  if (!isSupabaseConfigured || !supabase) return starterSessions;
  const { data, error } = await supabase.from('sessions').select('*').order('day').order('start_time');
  if (error) throw new Error(error.message);
  return data as TutorSession[];
}
