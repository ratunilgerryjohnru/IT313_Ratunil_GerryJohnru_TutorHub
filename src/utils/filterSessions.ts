import type { Category, TutorSession } from '@/types/tutoring';

export function filterSessions(sessions: TutorSession[], query: string, category: 'All' | Category): TutorSession[] {
  const normalized = query.trim().toLowerCase();
  return sessions.filter((session) =>
    (category === 'All' || session.category === category)
    && (!normalized || session.subject.toLowerCase().includes(normalized) || session.tutor.toLowerCase().includes(normalized))
  );
}
