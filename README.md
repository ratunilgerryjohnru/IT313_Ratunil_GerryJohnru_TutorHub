# TutorHub

**TutorHub** is a campus peer tutoring mobile app built with React Native (Expo, TypeScript) that lets students sign in, browse and filter peer tutoring sessions, book sessions with schedule conflict detection, check in within 200 meters of the room, set local reminders, manage a profile photo, and switch between Light and Dark themes.

---

## ✨ Features (From the User's Point of View)

- **Authentication:** Register, log in, and log out with Supabase Auth. The session survives app restarts.
- **Browse & Search Sessions:** View all tutoring sessions in a list with pull-to-refresh, search by subject or tutor name, and filter by category chips.
- **Session Details:** View full schedule, room, tutor, description, and location.
- **Book a Session:** Open a modal booking form with student ID (10 digits) and topic (5+ characters) validation.
- **Schedule Conflict Check (F21):** Before saving a booking, TutorHub checks if the new session overlaps with an already-booked session on the same day. Touching times (e.g., 13:00–14:30 and 14:30–16:00) do not conflict. Conflicting sessions show a warning on the form ("Book anyway") and a "Conflict" label on the list.
- **My Bookings:** See booked sessions, cancel bookings with confirmation, and see real-time badge updates.
- **Check-in:** Check in to a booked session only when within **200 meters** of the room using haversine distance.
- **Reminders:** Schedule and cancel local notifications for booked sessions.
- **Profile Photo:** Choose from library or take a photo with the camera (with permissions requested only on tap).
- **Light / Dark Mode (F22 Enhancement):** Toggle between light and dark themes on the Profile tab; preference is persisted across restarts.
- **Offline / Error Handling:** Airplane mode shows an error view with a **Retry** button; data reloads when back online.

---

## 🛠 Tools Used & What Each Does

| Tool                                    | Purpose                                                                                |
| --------------------------------------- | -------------------------------------------------------------------------------------- |
| **Expo (TypeScript, strict)**           | Cross-platform React Native framework and build tooling                                |
| **Expo Router / React Navigation 7**    | File-based / stack + bottom-tab navigation with typed routes/params                    |
| **Zustand (+ persist)**                 | Client UI state: search text, category filter, profile photo URI, and theme preference |
| **TanStack Query**                      | Server state caching, loading/error states, refetch, and mutation invalidation         |
| **Supabase (Database + Auth)**          | Postgres backend, Auth accounts, and Row Level Security (RLS)                          |
| **AsyncStorage**                        | Local persistence under the hood for Zustand `persist`                                 |
| **expo-image-picker**                   | Library and camera photo selection with permission handling                            |
| **expo-location**                       | Current location for the 200 m check-in validation                                     |
| **expo-notifications**                  | Local session reminders                                                                |
| **Jest + React Native Testing Library** | Unit, component, and screen tests                                                      |
| **EAS Build**                           | Cloud build profiles (`development`, `preview` APK, `production`)                      |
| **Git & GitHub**                        | Version control and public submission repository                                       |

---

## 🧭 Navigation Structure & Route Params

```text
RootNavigator
├── SplashScreen (while session & persisted stores restore)
├── Auth Stack (when signed out)
│   ├── LoginScreen
│   └── RegisterScreen
└── App Stack (when signed in)
    ├── Bottom Tabs
    │   ├── Sessions (SessionsScreen)
    │   ├── My Bookings (MyBookingsScreen) — badge = booking count
    │   └── Profile (ProfileScreen) — photo actions + Theme toggle + Logout
    ├── SessionDetails — params: { sessionId: number }
    └── BookSession (modal) — params: { sessionId: number }
```
