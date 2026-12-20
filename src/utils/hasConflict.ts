import type { TutorSession } from '@/types/tutoring';

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function hasConflict(candidate: TutorSession, bookedSessions: TutorSession[]): TutorSession | null {
  return bookedSessions.find((session) =>
    session.day === candidate.day
    && timeToMinutes(candidate.start_time) < timeToMinutes(session.end_time)
    && timeToMinutes(candidate.end_time) > timeToMinutes(session.start_time)
  ) ?? null;
}
