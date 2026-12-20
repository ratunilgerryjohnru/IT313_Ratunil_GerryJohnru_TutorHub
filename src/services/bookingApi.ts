import { isSupabaseConfigured, supabase } from '@/services/supabase';
import type { Booking } from '@/types/tutoring';

export async function fetchBookings(): Promise<Booking[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data as Booking[];
}

export async function createBooking(input: { session_id: number; student_id: string; topic: string }): Promise<Booking> {
  if (!isSupabaseConfigured || !supabase) throw new Error('Configure Supabase before booking.');
  const { data, error } = await supabase.from('bookings').insert(input).select().single();
  if (error) {
    if (error.code === '23505') throw new Error('You have already booked this session.');
    throw new Error(error.message);
  }
  return data as Booking;
}

export async function cancelBooking(id: number): Promise<void> {
  if (!isSupabaseConfigured || !supabase) throw new Error('Configure Supabase before canceling.');
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function updateCheckedIn(id: number, checkedIn: boolean): Promise<void> {
  if (!isSupabaseConfigured || !supabase) throw new Error('Configure Supabase before checking in.');
  const { error } = await supabase.from('bookings').update({ checked_in: checkedIn }).eq('id', id);
  if (error) throw new Error(error.message);
}
